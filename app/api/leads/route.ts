import { NextRequest, NextResponse } from "next/server";

type LeadType = "Comprar casa" | "Vender casa";

type LeadPayload = {
  tipoSolicitud?: LeadType;
  nombre?: string;
  telefono?: string;
  nss?: string;
  ciudad?: string;
  direccion?: string;
  comentarios?: string;
  website?: string;
  formStartedAt?: string;
};

const recentSubmissions = new Map<string, number>();

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as LeadPayload;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  const validationError = validateLead(payload);
  if (validationError) {
    return NextResponse.json({ ok: false, error: validationError }, { status: 400 });
  }

  const spamError = detectBasicSpam(payload, ip);
  if (spamError) {
    return NextResponse.json({ ok: false, error: spamError }, { status: 429 });
  }

  const endpoint = process.env.GOOGLE_SHEETS_WEB_APP_URL;
  if (!endpoint) {
    return NextResponse.json({ ok: false, error: "Falta configurar GOOGLE_SHEETS_WEB_APP_URL." }, { status: 500 });
  }

  const lead = {
    secret: process.env.GOOGLE_SHEETS_SECRET ?? "",
    tipoSolicitud: payload.tipoSolicitud,
    nombre: clean(payload.nombre),
    telefono: clean(payload.telefono),
    nss: clean(payload.nss),
    ciudad: clean(payload.ciudad),
    direccion: clean(payload.direccion),
    comentarios: clean(payload.comentarios),
    fechaHora: new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" })
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(lead),
    cache: "no-store"
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "No pudimos guardar la informacion. Intenta de nuevo." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

function validateLead(payload: LeadPayload) {
  if (payload.website) return "No se pudo enviar el formulario.";
  if (!payload.tipoSolicitud || !["Comprar casa", "Vender casa"].includes(payload.tipoSolicitud)) return "Tipo de solicitud invalido.";
  if (!clean(payload.nombre) || clean(payload.nombre).length < 3) return "Ingresa tu nombre.";
  if (!isValidPhone(payload.telefono)) return "Ingresa un telefono valido.";

  if (payload.tipoSolicitud === "Comprar casa") {
    if (!/^\d{11}$/.test(clean(payload.nss))) return "El NSS debe tener 11 digitos.";
    if (!clean(payload.ciudad)) return "Ingresa tu ciudad.";
  }

  if (payload.tipoSolicitud === "Vender casa" && !clean(payload.direccion)) {
    return "Ingresa la direccion de la propiedad.";
  }

  return null;
}

function detectBasicSpam(payload: LeadPayload, ip: string) {
  const startedAt = Number(payload.formStartedAt);
  if (!startedAt || Date.now() - startedAt < 2500) return "Espera unos segundos antes de enviar.";

  const lastSubmission = recentSubmissions.get(ip) ?? 0;
  if (Date.now() - lastSubmission < 15000) return "Espera un momento antes de enviar otro formulario.";

  recentSubmissions.set(ip, Date.now());
  return null;
}

function clean(value?: string) {
  return String(value ?? "").trim().slice(0, 500);
}

function isValidPhone(value?: string) {
  const cleaned = clean(value);
  return /^[0-9+\s()-]{10,16}$/.test(cleaned);
}
