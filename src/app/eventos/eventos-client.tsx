"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { Modal } from "@/components/modal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { contact } from "@/lib/site";

const presentingSponsor = { src: "/brand/logos/bac.png", alt: "BAC", width: 1456, height: 390 };
const invitingSponsor = { src: "/brand/logos/fuentepura.png", alt: "Fuente Pura", width: 880, height: 798 };

const mainSponsorLogos = [
  { src: "/brand/logos/excel-talleres.png", alt: "Excel Talleres", width: 480, height: 200 },
  { src: "/brand/logos/tassinari.png", alt: "Tassinari Visual Communication", width: 500, height: 281 },
  { src: "/brand/logos/excel-repuestos.png", alt: "Excel Repuestos", width: 480, height: 200 },
];

const sponsorLogos = [
  { src: "/brand/logos/atabal.png", alt: "Atabal Café" },
  { src: "/brand/logos/disruptivas.png", alt: "Disruptivas" },
  { src: "/brand/logos/az.png", alt: "AZ Producciones" },
  { src: "/brand/logos/holidayinn.png", alt: "Holiday Inn Express Managua" },
  { src: "/brand/logos/cna.png", alt: "CNA Salud Spa" },
  { src: "/brand/logos/doubletree.png", alt: "DoubleTree by Hilton" },
  { src: "/brand/logos/impacthub.png", alt: "Impact Hub Managua" },
  { src: "/brand/logos/sur.png", alt: "SUR" },
  { src: "/brand/logos/gsq.png", alt: "Grupo Sur Química" },
  { src: "/brand/logos/elizabeth.png", alt: "Elizabeth Balloons & Flowers" },
  { src: "/brand/logos/rh.png", alt: "RH Producciones" },
];

const galleryPhotos = [
  { src: "/brand/evento-galeria/seleccion-00.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-03.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-05.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-07.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-08.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-09.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-12.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-13.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-16.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-18.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-22.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-25.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-28.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-29.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-30.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-34.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-36.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-39.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-42.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-46.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-49.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-53.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-54.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-55.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-56.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-57.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-59.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-60.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-62.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-63.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-66.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-69.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-71.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-76.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-77.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-78.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-79.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-80.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-81.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-82.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-83.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-85.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-86.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-87.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-88.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-89.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-91.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-92.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-93.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-95.jpg", alt: "Fotografía del evento Brand Lab Live" },
  { src: "/brand/evento-galeria/seleccion-96.jpg", alt: "Fotografía del evento Brand Lab Live" },
];

const pressLinks = [
  {
    label: "Facebook — BAC Nicaragua",
    href: "https://facebook.com/100063547838415/posts/1708112484650330/?rdid=wdNtNS5KG9mOHtOE&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1GER2uDtqU%2F#",
  },
  {
    label: "Negocios y Entretenimiento Nicaragua — Blogspot",
    href: "https://negociosyentretenimientonic.blogspot.com/2026/09/bac-nicaragua-presente-en-la-primera.html",
  },
  {
    label: "Mizpa Noticias",
    href: "https://mizpanoticias.com/bac-nicaragua-presente-en-la-primera-edicion-de-brand-lab-con-la-conferencia-las-marcas-no-venden-significan/",
  },
  {
    label: "Facebook — Publicación del evento",
    href: "https://www.facebook.com/story.php?story_fbid=1757360785459583&id=100035570362007&rdid=8ji1hcmloqZOijDA#",
  },
];

const navLinks = [
  { label: "Lo que fue", href: "#resumen" },
  { label: "Galería", href: "#galeria" },
  { label: "Lab RIC 2026", href: "/eventos/ric-2026" },
  { label: "Blog Brand", href: "/blog" },
  { label: "Volver al sitio", href: "/", back: true },
];

export function EventosClient() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const showPrev = () => setLightbox((i) => (i === null ? null : (i - 1 + galleryPhotos.length) % galleryPhotos.length));
  const showNext = () => setLightbox((i) => (i === null ? null : (i + 1) % galleryPhotos.length));

  return (
    <div className="floor-dark overflow-x-hidden bg-abyss text-on-dark-soft">
      <ScrollReveal />

      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <SiteHeader homeHref="/" links={navLinks} maxWidth={1180} />

      <main id="contenido">
        <section aria-labelledby="h-evento-hero" className="relative overflow-hidden bg-navy-2" style={{ aspectRatio: "1920 / 711" }}>
          <h1 id="h-evento-hero" className="sr-only">Galería de eventos — Brand Lab Live</h1>
          <Image
            src="/brand/evento-banner-galeria.png"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            className="object-cover object-center"
            preload
          />
        </section>

        <section aria-labelledby="h-bienvenida" className="bg-navy text-white">
          <div className="mx-auto max-w-[1100px] gutter py-24 lg:grid lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-14">
            <div className="rv">
              <div className="t-label text-orange">
                Bienvenido a la galería
              </div>
              <h2 id="h-bienvenida" className="mt-4 t-headline text-white">
                Gracias por llegar hasta aquí
              </h2>
              <p className="mt-[18px] measure t-body text-body-on-navy">
                Este espacio nació para que puedas revivir los diferentes eventos que hemos venido realizando: las conversaciones, los rostros y los momentos que le dan vida a Brand Lab.
              </p>
              <p className="mt-4 t-body text-body-on-navy">
                Si quieres ser parte de los próximos, síguenos en nuestras redes sociales — ahí anunciamos cada nueva edición antes que en ningún otro lugar.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-md btn-primary">
                  Síguenos en Instagram <Icon name="arrow-right" />
                </a>
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-md btn-navy">
                  Síguenos en Facebook
                </a>
              </div>
              <p className="mt-10 text-orange" style={{ fontStyle: "italic", fontWeight: 600, fontSize: "1.75rem" }}>
                Samuel García
              </p>
              <p className="-mt-1 t-meta text-body-muted">Fundador de Brand Lab</p>
            </div>
            <div className="rv mt-12 flex justify-center lg:mt-0">
              <Image
                src="/brand/tv-descubriras.png"
                alt="Samuel García, fundador de Brand Lab"
                width={840}
                height={840}
                className="h-auto w-full max-w-[380px] drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="h-conferencia-banner" className="relative overflow-hidden bg-navy-2" style={{ aspectRatio: "1920 / 711" }}>
          <h2 id="h-conferencia-banner" className="sr-only">Las marcas no venden, significan — La Conferencia</h2>
          <Image
            src="/brand/evento-banner-conferencia.png"
            alt=""
            fill
            sizes="100vw"
            quality={90}
            className="object-cover object-center"
          />
        </section>

        <section aria-labelledby="h-patrocinan" className="floor-light bg-white py-[48px]">
          <div className="mx-auto max-w-[1100px] gutter">
            <h2 id="h-patrocinan" className="sr-only">Patrocinadores</h2>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:divide-x sm:divide-ink/10">
              <div className="flex flex-col items-center gap-6 sm:px-6">
                <p className="t-label text-orange-ink">Presenta</p>
                <div className="flex min-h-[130px] flex-1 items-center justify-center">
                  <div className="flex h-[130px] w-[300px] max-w-full items-center justify-center overflow-hidden rounded-2xl border border-ink/10 bg-white p-8 shadow-[0_28px_54px_-28px_rgba(2,34,47,0.5)]">
                    <Image
                      src={presentingSponsor.src}
                      alt={presentingSponsor.alt}
                      width={presentingSponsor.width}
                      height={presentingSponsor.height}
                      className="h-full w-full object-contain"
                      priority
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-6 sm:px-6">
                <p className="t-label text-body-muted">Invita</p>
                <div className="flex min-h-[130px] flex-1 items-center justify-center">
                  <div className="flex h-[110px] w-[150px] items-center justify-center overflow-hidden rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_20px_40px_-30px_rgba(2,34,47,0.4)]">
                    <Image
                      src={invitingSponsor.src}
                      alt={invitingSponsor.alt}
                      width={invitingSponsor.width}
                      height={invitingSponsor.height}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-6 sm:px-6">
                <p className="t-label text-body-muted">Patrocinan</p>
                <div className="flex min-h-[130px] flex-1 flex-wrap items-center justify-center gap-3">
                  {mainSponsorLogos.map((logo) => (
                    <div
                      key={logo.alt}
                      className="flex h-[74px] w-[96px] items-center justify-center overflow-hidden rounded-xl border border-ink/10 bg-white p-3 shadow-[0_16px_30px_-24px_rgba(2,34,47,0.4)]"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={logo.width}
                        height={logo.height}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-ink/10 pt-8">
              <span className="shrink-0 t-label text-body-muted">
                Con el apoyo de
              </span>
              <div className="group relative flex-1 overflow-hidden" style={{ WebkitMaskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)", maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
                <div className="flex w-max animate-marq items-center gap-[70px] py-2 [animation-duration:30s] group-hover:[animation-play-state:paused]">
                  {sponsorLogos.concat(sponsorLogos).map((logo, index) => (
                    <Image
                      key={`${logo.alt}-${index}`}
                      src={logo.src}
                      alt={logo.alt}
                      width={210}
                      height={64}
                      className="h-[48px] w-auto max-w-[160px] object-contain grayscale opacity-50 transition duration-300 hover:grayscale-0 hover:opacity-100"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="h-resumen" id="resumen" className="scroll-mt-[70px] bg-navy text-white">
          <div className="mx-auto max-w-[1100px] gutter py-24">
            <div className="rv max-w-[720px]">
              <div className="t-label text-orange">
                Nota informativa
              </div>
              <h2 id="h-resumen" className="mt-4 t-headline text-white">
                Así se llevó a cabo Brand Lab
              </h2>
            </div>

            <div className="rv mt-10 grid grid-cols-1 gap-[14px] sm:grid-cols-3">
              <div className="rounded-[16px] border border-white/10 bg-abyss-surface p-6">
                <div className="t-label text-sky font-semibold">Fecha</div>
                <div className="mt-3 t-body font-bold text-white">19 de septiembre de 2026</div>
              </div>
              <div className="rounded-[16px] border border-white/10 bg-abyss-surface p-6">
                <div className="t-label text-sky font-semibold">Hora</div>
                <div className="mt-3 t-body tnum font-bold text-white">9:00 a.m. – 11:30 a.m.</div>
              </div>
              <div className="rounded-[16px] border border-white/10 bg-abyss-surface p-6">
                <div className="t-label text-sky font-semibold">Lugar</div>
                <div className="mt-3 t-body font-bold text-white">DoubleTree by Hilton Managua</div>
              </div>
            </div>

            <div className="rv mt-14 max-w-[760px]">
              <p className="t-quote text-orange">
                “Brand Lab propone cambiar la conversación: el problema de las empresas no es el marketing, es la falta de estrategia de marca.”
              </p>
              <p className="mt-8 measure t-body text-body-on-navy">
                ¿Qué hace que una marca sea elegida, recordada y recomendada por las personas? Con el propósito de abrir esta conversación nació <strong className="text-white font-semibold">Brand Lab Live</strong>, un espacio creado para empresarios, emprendedores, profesionales y estudiantes que buscan comprender el branding desde una perspectiva estratégica y no únicamente como una herramienta de comunicación.
              </p>
            </div>

            <div className="rv mt-11 overflow-hidden rounded-[20px]">
              <Image
                src="/brand/evento-galeria/foto-41.jpg"
                alt="Vista general del escenario durante la conferencia de Brand Lab Live"
                width={1600}
                height={1066}
                quality={90}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="rv mt-16 grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_.85fr] lg:items-center">
              <div className="space-y-5 measure t-body text-body-on-navy">
                <p>
                  En su primera edición, <strong className="text-white font-semibold">Brand Lab</strong> presentó la conferencia “Las marcas no venden, significan”, una propuesta que invitó a reflexionar sobre el verdadero papel de las marcas en el crecimiento de las organizaciones y cómo estas pueden convertirse en uno de los activos más valiosos de un negocio cuando son construidas desde el propósito, la coherencia y una propuesta de valor diferenciada.
                </p>
                <p>
                  Durante la conferencia se abordaron temas como el origen del branding y su evolución como disciplina estratégica; la diferencia entre branding y marketing; el papel de la marca en la generación de confianza, preferencia y valor; y los desafíos que enfrentan hoy las organizaciones para conectar con consumidores cada vez más informados, exigentes e hiperconectados.
                </p>
              </div>
              <div className="overflow-hidden rounded-[20px]">
                <Image
                  src="/brand/evento-galeria/foto-45.jpg"
                  alt="Samuel García presentando la conferencia Las marcas no venden, significan"
                  width={1600}
                  height={1066}
                  quality={90}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="rv mt-16 grid gap-x-12 gap-y-8 lg:grid-cols-[.85fr_1fr] lg:items-center">
              <div className="overflow-hidden rounded-[20px] lg:order-1">
                <Image
                  src="/brand/evento-galeria/seleccion-63.jpg"
                  alt="Sara Avilés y Gilda Tinoco durante el conversatorio estratégico"
                  width={1600}
                  height={1066}
                  quality={90}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="space-y-5 measure t-body text-body-on-navy lg:order-2">
                <p>
                  La jornada también buscó desmitificar algunas de las ideas más comunes alrededor del branding, recordando que una marca no es únicamente un logotipo, un nombre o una campaña publicitaria, sino el conjunto de percepciones, experiencias y relaciones que una empresa construye con sus clientes a lo largo del tiempo.
                </p>
                <p>
                  Como parte del evento, se desarrolló un Conversatorio Estratégico con la participación de{" "}
                  <strong className="text-white font-semibold">María José Amador</strong>, Jefa de Comunicación de BAC Nicaragua;{" "}
                  <strong className="text-white font-semibold">Gilda Tinoco</strong>, Gerente Regional de Comunicación y Sostenibilidad de Claro Centroamérica; y{" "}
                  <strong className="text-white font-semibold">Sara Avilés</strong>, especialista en marketing digital.
                </p>
              </div>
            </div>

            <div className="rv mt-16 grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_.85fr] lg:items-center">
              <div className="space-y-5 measure t-body text-body-on-navy">
                <p>
                  La conferencia fue impartida por <strong className="text-white font-semibold">Samuel García</strong>, fundador de Brand Lab, consultor en branding y estrategia de marca con más de una década de experiencia acompañando a empresas y emprendedores en procesos de posicionamiento, diferenciación y construcción de valor.
                </p>
                <p className="t-quote text-white">
                  “Hoy las empresas hablan mucho de vender más, pero muy poco de construir marcas que permanezcan en el tiempo. Brand Lab nace para cambiar esa conversación y recordar que las marcas más valiosas no son necesariamente las que más venden, sino aquellas que logran ocupar un lugar en la vida de las personas”, expresó <strong className="text-white font-semibold">García</strong>.
                </p>
              </div>
              <div className="overflow-hidden rounded-[20px]">
                <Image
                  src="/brand/evento-galeria/foto-70.jpg"
                  alt="Samuel García junto a María José Amador, Sara Avilés y Gilda Tinoco"
                  width={1600}
                  height={1066}
                  quality={90}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            <div className="rv mt-16 max-w-[760px]">
              <p className="measure t-body text-body-on-navy">
                Con esta iniciativa, <strong className="text-white font-semibold">Brand Lab</strong> busca impulsar una nueva forma de entender el branding en Nicaragua, promoviendo una visión donde la estrategia, el propósito y la experiencia del cliente sean los pilares para construir empresas más sólidas, competitivas y sostenibles.
              </p>
              <p className="mt-8 t-body text-body-on-navy">
                Porque, al final, las marcas no venden. Significan.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="h-galeria" id="galeria" className="floor-light scroll-mt-[70px] bg-bone text-navy">
          <div className="mx-auto max-w-[1100px] gutter py-24">
            <div className="rv max-w-[680px]">
              <div className="t-label text-blue-ink">
                Galería
              </div>
              <h2 id="h-galeria" className="mt-4 t-headline text-navy">
                Galería de fotos
              </h2>
              <p className="mt-4 t-body-sm text-body-muted">
                Toca una fotografía para verla en grande.
              </p>
            </div>
            <div className="rv mt-11 flex gap-4 overflow-x-auto pb-4" style={{ scrollSnapType: "x mandatory" }}>
              {galleryPhotos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightbox(index)}
                  className="group relative aspect-[4/5] w-[220px] shrink-0 overflow-hidden rounded-2xl border border-navy/10 bg-white sm:w-[260px]"
                  style={{ scrollSnapAlign: "start" }}
                  aria-label={`Ver fotografía: ${photo.alt}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="260px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="h-medios" className="floor-light bg-bone text-navy">
          <div className="mx-auto max-w-[1100px] gutter py-24">
            <div className="rv max-w-[680px]">
              <div className="t-label text-orange-ink">
                Punto noticioso
              </div>
              <h2 id="h-medios" className="mt-4 t-headline text-navy">
                En los medios
              </h2>
              <p className="mt-4 t-body text-body-muted">
                Así se comentó la primera edición de Brand Lab Live en medios y redes.
              </p>
            </div>
            <div className="rv mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pressLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href.startsWith("http") ? item.href : `https://${item.href}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-[16px] border border-navy/10 bg-white px-6 py-5 transition-colors hover:border-navy/25 hover:shadow-[0_20px_40px_-30px_rgba(2,34,47,0.4)]"
                >
                  <span className="t-body-sm font-semibold text-navy">{item.label}</span>
                  <Icon name="arrow-right" size={16} className="shrink-0 text-orange-ink" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="h-cierre" className="relative overflow-hidden bg-abyss text-center text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 -top-24 h-[360px] w-[360px] rounded-full bg-orange/20 blur-3xl" />
            <div className="absolute -right-24 -bottom-24 h-[360px] w-[360px] rounded-full bg-sky/20 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-[1100px] gutter py-24">
            <div className="rv">
              <div className="t-label text-sky">
                Brand Lab Live
              </div>
              <h2 id="h-cierre" className="mt-4 t-display text-white">
                Nos vemos en <span className="text-orange">2027</span>
              </h2>
              <p className="mt-5 max-w-[560px] t-lead text-body-on-abyss mx-auto">
                Prepárate para la segunda edición. Síguenos en redes para ser el primero en enterarte.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-primary">
                  Instagram <Icon name="arrow-right" />
                </a>
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-navy">
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        maxWidth={1180}
        trailing={
          <a className="navlink inline-flex min-h-[44px] items-center gap-2" href="/">
            <Icon name="arrow-left" size={14} />
            Volver al sitio principal
          </a>
        }
      />

      <Modal
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        label="Fotografía del evento"
        panelClassName="w-full max-w-[900px]"
      >
        {lightbox !== null ? (
          <div className="relative">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[16px] bg-abyss">
              <Image
                src={galleryPhotos[lightbox].src}
                alt={galleryPhotos[lightbox].alt}
                fill
                sizes="900px"
                quality={92}
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Fotografía anterior"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
              >
                <Icon name="arrow-left" size={18} />
              </button>
              <p className="t-body-sm text-body-on-abyss">{galleryPhotos[lightbox].alt}</p>
              <button
                type="button"
                onClick={showNext}
                aria-label="Fotografía siguiente"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white"
              >
                <Icon name="arrow-right" size={18} />
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
