"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Loader2, Upload } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export function InfonavitForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const formStartedAt = useMemo(() => Date.now().toString(), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await submitLead(formData);
      form.reset();
      setState("success");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No pudimos enviar tus datos. Revisa la informacion o intenta de nuevo.");
      setState("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-md border border-stone-200 bg-white p-5 shadow-sm md:grid-cols-2">
      <input type="hidden" name="tipoSolicitud" value="Comprar casa" />
      <input type="hidden" name="formStartedAt" value={formStartedAt} />
      <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
      <label className="grid gap-2 md:col-span-2">
        <span className="label">Nombre</span>
        <input className="field" name="nombre" autoComplete="name" required />
      </label>
      <label className="grid gap-2">
        <span className="label">Telefono</span>
        <input className="field" name="telefono" inputMode="tel" autoComplete="tel" required />
      </label>
      <label className="grid gap-2">
        <span className="label">NSS</span>
        <input className="field" name="nss" inputMode="numeric" minLength={11} maxLength={11} required />
      </label>
      <label className="grid gap-2 md:col-span-2">
        <span className="label">Ciudad</span>
        <input className="field" name="ciudad" autoComplete="address-level2" required />
      </label>
      <SubmitButton state={state} label="Recibir asesoria gratuita" />
      <FormMessage state={state} error={message} success="Listo. Recibimos tus datos y te contactaremos por WhatsApp." />
    </form>
  );
}

export function SellHomeForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const formStartedAt = useMemo(() => Date.now().toString(), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await submitLead(formData);
      form.reset();
      setState("success");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No pudimos enviar la solicitud. Revisa los campos obligatorios o intenta de nuevo.");
      setState("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-md border border-stone-200 bg-white p-5 shadow-sm">
      <input type="hidden" name="tipoSolicitud" value="Vender casa" />
      <input type="hidden" name="formStartedAt" value={formStartedAt} />
      <input className="hidden" name="website" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="label">Nombre</span>
          <input className="field" name="nombre" autoComplete="name" required />
        </label>
        <label className="grid gap-2">
          <span className="label">Telefono</span>
          <input className="field" name="telefono" inputMode="tel" autoComplete="tel" required />
        </label>
      </div>
      <label className="grid gap-2">
        <span className="label">Direccion</span>
        <input className="field" name="direccion" autoComplete="street-address" required />
      </label>
      <label className="grid gap-2">
        <span className="label">Comentarios</span>
        <textarea className="field min-h-28" name="comentarios" placeholder="Cuentanos zona, adeudo, precio aproximado o cualquier detalle importante." />
      </label>
      <label className="grid gap-2">
        <span className="label">Fotos</span>
        <span className="flex min-h-24 cursor-pointer items-center justify-center gap-3 rounded-md border border-dashed border-stone-300 bg-stone-50 px-4 py-5 text-sm text-stone-600 transition hover:border-gold hover:bg-gold/5">
          <Upload className="h-5 w-5 text-gold" />
          Subir fotos de la propiedad
          <input className="sr-only" name="fotos" type="file" accept="image/*" multiple />
        </span>
      </label>
      <SubmitButton state={state} label="Recibir propuesta gratuita" />
      <FormMessage state={state} error={message} success="Gracias. Guardamos tu solicitud y un asesor revisara tu propiedad." />
    </form>
  );
}

function SubmitButton({ state, label }: { state: FormState; label: string }) {
  return (
    <button className="btn-gold w-full" type="submit" disabled={state === "loading"}>
      {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
      {state === "loading" ? "Enviando..." : label}
    </button>
  );
}

function FormMessage({ state, success, error }: { state: FormState; success: string; error: string }) {
  if (state === "idle" || state === "loading") return null;

  return (
    <p className={`rounded-md px-4 py-3 text-sm ${state === "success" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>
      {state === "success" ? success : error || "No pudimos enviar el formulario. Intenta de nuevo o escribenos por WhatsApp."}
    </p>
  );
}

async function submitLead(formData: FormData) {
  const payload = Object.fromEntries(
    Array.from(formData.entries()).map(([key, value]) => [key, value instanceof File ? value.name : value])
  );

  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const result = (await response.json()) as { ok: boolean; error?: string };
  if (!response.ok || !result.ok) throw new Error(result.error);
}
