import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  Clock,
  ClipboardCheck,
  FileWarning,
  Hammer,
  Home,
  HousePlus,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  UserRoundCheck,
  Wrench,
  XCircle
} from "lucide-react";
import Image from "next/image";
import { InfonavitForm, SellHomeForm } from "@/components/LeadForms";
import { defaultAdvisorWhatsapp } from "@/lib/whatsapp";

const whatsapp = defaultAdvisorWhatsapp();
const catalogUrl = "https://wa.me/c/5214775953053";

const propertyStates = [
  { icon: Banknote, label: "Casas con adeudos" },
  { icon: ShieldCheck, label: "Casas invadidas" },
  { icon: Wrench, label: "Casas sin mantenimiento" },
  { icon: FileWarning, label: "Problemas legales" },
  { icon: Home, label: "Creditos hipotecarios" },
  { icon: Clock, label: "Venta rapida" },
  { icon: Hammer, label: "Sin invertir dinero" },
  { icon: UserRoundCheck, label: "Asesoria gratuita" }
];

const otherProcess = ["Tramites largos", "Gastos adicionales", "Reparaciones obligatorias", "Procesos complicados"];
const hogarLibreProcess = ["Venta rapida", "Sin reparaciones", "Sin invertir dinero", "Acompanamiento completo", "Oferta rapida"];

const steps = [
  ["Paso 1", "Llena el formulario"],
  ["Paso 2", "Un asesor te contacta"],
  ["Paso 3", "Analizamos tu caso"],
  ["Paso 4", "Te presentamos opciones o una propuesta"]
];

const testimonials = [
  { name: "Comprador INFONAVIT", text: "Me explicaron que podia hacer con mi credito y me mostraron opciones reales para empezar." },
  { name: "Propietario vendedor", text: "Tenia adeudo y no sabia por donde iniciar. Me orientaron sin cobrarme por la primera asesoria." },
  { name: "Familia compradora", text: "La atencion por WhatsApp fue rapida, clara y profesional desde el primer mensaje." }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream">
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,16,16,.96),rgba(16,16,16,.76)),url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center" />
        <nav className="section relative flex items-center justify-between py-5">
          <Logo variant="nav" />
          <a className="hidden rounded-md border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 sm:inline-flex" href={whatsapp}>
            WhatsApp
          </a>
        </nav>

        <div className="section relative grid min-h-[720px] items-center gap-10 pb-16 pt-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <div className="mb-6 hidden md:block">
              <Logo variant="hero" />
            </div>
            <p className="inline-flex items-center gap-2 rounded-md border border-gold/35 bg-white/10 px-3 py-2 text-sm text-stone-100">
              <MapPin className="h-4 w-4 text-gold" />
              Hogar Libre Inmobiliaria en Leon, Guanajuato
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
              Compra o vende tu casa con asesoria inmobiliaria profesional
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200">
              Te ayudamos a encontrar propiedades disponibles con apoyo INFONAVIT o a vender tu casa en cualquier condicion, sin complicarte el proceso.
            </p>
            <div className="mt-8 grid gap-3 text-sm text-stone-200 sm:grid-cols-3">
              {["Asesoria gratuita", "Atencion por WhatsApp", "Opciones claras"].map((item) => (
                <p key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <HeroChoice
              href="#comprar-casa"
              icon={<HousePlus className="h-8 w-8" />}
              title="Quiero comprar una casa"
              copy="Descubre las propiedades disponibles y encuentra la casa ideal para ti con apoyo INFONAVIT."
            />
            <HeroChoice
              href="#vender-casa"
              icon={<Home className="h-8 w-8" />}
              title="Quiero vender mi casa"
              copy="Compramos casas en cualquier condicion. Llena el formulario y recibe asesoria gratuita."
              dark
            />
          </div>
        </div>
      </section>

      <section id="comprar-casa" className="section grid gap-8 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionIntro
          eyebrow="Comprar casa"
          title="Quieres comprar casa con INFONAVIT"
          copy="Compartenos tus datos y un asesor te contactara para revisar tu caso, explicarte tus opciones y enviarte propiedades disponibles."
        />
        <InfonavitForm />
      </section>

      <section className="bg-white py-14">
        <div className="section grid items-center gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Catalogo</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">Catalogo de Propiedades</h2>
            <p className="mt-4 max-w-2xl leading-7 text-stone-600">
              Consulta propiedades disponibles directamente en WhatsApp y recibe orientacion para encontrar una opcion que se ajuste a tu credito y presupuesto.
            </p>
          </div>
          <a className="btn-primary w-full justify-center md:w-fit lg:justify-self-end" href={catalogUrl}>
            Ver Propiedades Disponibles <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="section py-14">
        <SectionIntro
          eyebrow="Venta de casas"
          title="Compramos tu casa en cualquier estado"
          copy="No necesitas invertir en reparaciones ni resolver todo antes de pedir asesoria. Revisamos tu situacion y buscamos una salida viable."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {propertyStates.map(({ icon: Icon, label }) => (
            <article key={label} className="rounded-md border border-gold/20 bg-white p-5 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-md bg-ink text-gold">
                <Icon className="h-6 w-6" />
              </div>
              <p className="mt-4 font-semibold text-ink">{label}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="vender-casa" className="bg-white py-14">
        <div className="section grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionIntro
            eyebrow="Vender Casa"
            title="Quieres vender tu casa"
            copy="Llena el formulario. Jonathan Rodriguez y el equipo de Hogar Libre revisaran tu caso para darte asesoria gratuita y una ruta clara."
          />
          <SellHomeForm />
        </div>
      </section>

      <section className="section py-14">
        <SectionIntro
          eyebrow="Comparativa"
          title="Por que vender con Hogar Libre"
          copy="Nuestro enfoque esta pensado para propietarios que necesitan una solucion practica, sin gastos innecesarios ni procesos confusos."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <ComparisonCard title="Otros" items={otherProcess} type="bad" />
          <ComparisonCard title="Hogar Libre" items={hogarLibreProcess} type="good" />
        </div>
      </section>

      <section className="bg-ink py-14 text-white">
        <div className="section">
          <SectionIntro
            eyebrow="Proceso"
            title="Como funciona"
            copy="En pocos pasos podemos entender si quieres comprar, vender o recibir una propuesta para tu propiedad."
            dark
          />
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {steps.map(([step, title]) => (
              <article key={step} className="rounded-md border border-white/10 bg-white/8 p-6">
                <div className="grid h-11 w-11 place-items-center rounded-md bg-gold text-ink">
                  <ClipboardCheck className="h-6 w-6" />
                </div>
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-gold">{step}</p>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-14">
        <SectionIntro
          eyebrow="Beneficios"
          title="Trabaja con un equipo que genera confianza desde el primer contacto"
          copy="Una experiencia sencilla, enfocada en respuesta rapida, informacion clara y acompanamiento real."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["Atencion directa", "Hablas con un asesor que entiende tu objetivo y te guia por WhatsApp."],
            ["Opciones reales", "Te orientamos con propiedades disponibles o alternativas para vender."],
            ["Sin presion", "Recibes asesoria gratuita para tomar una decision informada."]
          ].map(([title, copy]) => (
            <article key={title} className="rounded-md border border-stone-200 bg-white p-6 shadow-sm">
              <Sparkles className="h-7 w-7 text-gold" />
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-600">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="section">
          <SectionIntro eyebrow="Testimonios" title="Clientes que buscan claridad desde el primer mensaje" copy="Ejemplos de testimonios para mostrar confianza mientras integras casos reales." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-md border border-stone-200 bg-[#fbfaf7] p-6">
                <div className="mb-4 flex gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="leading-7 text-stone-700">{item.text}</p>
                <p className="mt-5 text-sm font-bold text-ink">{item.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contacto" className="bg-ink py-10 text-white">
        <div className="section grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <Logo variant="footer" />
          <div className="grid gap-2 text-sm text-stone-300 md:text-right">
            <p className="font-bold text-white">Jonathan Rodriguez</p>
            <a className="inline-flex items-center gap-2 md:justify-end" href={whatsapp}>
              <Phone className="h-4 w-4 text-gold" />
              477 595 3053
            </a>
            <p>Paseo de los Insurgentes #304 Int. 115</p>
            <p>Jardines del Moral</p>
          </div>
        </div>
      </footer>

      <a
        className="fixed bottom-5 right-5 z-20 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-soft transition hover:scale-105"
        href={whatsapp}
        aria-label="Abrir WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </main>
  );
}

function HeroChoice({ href, icon, title, copy, dark = false }: { href: string; icon: React.ReactNode; title: string; copy: string; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`group rounded-md border p-6 shadow-soft transition hover:-translate-y-1 ${
        dark ? "border-gold/40 bg-gold text-ink" : "border-white/15 bg-white text-ink"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className={`grid h-14 w-14 place-items-center rounded-md ${dark ? "bg-ink text-gold" : "bg-gold/15 text-gold"}`}>{icon}</div>
        <ArrowRight className="h-6 w-6 transition group-hover:translate-x-1" />
      </div>
      <h2 className="mt-6 text-2xl font-bold md:text-3xl">{title}</h2>
      <p className={`mt-3 leading-7 ${dark ? "text-stone-800" : "text-stone-600"}`}>{copy}</p>
    </a>
  );
}

function ComparisonCard({ title, items, type }: { title: string; items: string[]; type: "good" | "bad" }) {
  const isGood = type === "good";
  return (
    <article className={`rounded-md border p-6 shadow-sm ${isGood ? "border-gold/40 bg-ink text-white" : "border-stone-200 bg-white text-ink"}`}>
      <h3 className={`text-2xl font-bold ${isGood ? "text-gold" : "text-stone-700"}`}>{title}</h3>
      <div className="mt-6 grid gap-3">
        {items.map((item) => (
          <p key={item} className={`flex items-center gap-3 rounded-md px-4 py-3 text-sm font-semibold ${isGood ? "bg-white/8" : "bg-stone-50"}`}>
            {isGood ? <CheckCircle2 className="h-5 w-5 text-gold" /> : <XCircle className="h-5 w-5 text-red-500" />}
            {item}
          </p>
        ))}
      </div>
    </article>
  );
}

function Logo({ variant = "nav" }: { variant?: "nav" | "hero" | "footer" }) {
  const isHero = variant === "hero";
  const isFooter = variant === "footer";

  return (
    <div className={`flex items-center gap-3 ${isHero ? "items-start" : ""}`}>
      <Image
        src="/hogar-libre-logo.svg"
        alt="Hogar Libre Consorcio Inmobiliario"
        width={isHero ? 144 : 64}
        height={isHero ? 144 : 64}
        className={`${isHero ? "h-28 w-28 md:h-36 md:w-36" : "h-14 w-14 md:h-16 md:w-16"} rounded-md object-contain shadow-sm`}
      />
      {!isHero && (
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Hogar Libre</p>
          <p className={`text-xs ${isFooter ? "text-stone-300" : "text-stone-300"}`}>Consorcio Inmobiliario</p>
        </div>
      )}
    </div>
  );
}

function SectionIntro({ eyebrow, title, copy, dark = false }: { eyebrow: string; title: string; copy: string; dark?: boolean }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      <h2 className={`mt-3 max-w-2xl text-3xl font-bold md:text-4xl ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      <p className={`mt-4 max-w-2xl leading-7 ${dark ? "text-stone-300" : "text-stone-600"}`}>{copy}</p>
    </div>
  );
}
