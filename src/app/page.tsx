import { Lockup } from "@/components/brand";
import { ContactDock, InstagramButton } from "@/components/cta";
import { type Work, WorkGallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Manifesto } from "@/components/manifesto";
import { CustomCursor, ReadingProgress, Reveal, ScrollMarquee, SplitTitle } from "@/components/motion";
import { FinalCTA, House, Location, Reviews, Services } from "@/components/sections";
import { RATINGS } from "@/lib/ratings";
import { ADDRESS, BOOKSY_URL, HOURS, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, SINCE, SITE_URL, WHATSAPP_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "Barbearia Alcateia",
  slogan: "Seu corte. Sua Alcateia.",
  foundingDate: "2017-08-01",
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  logo: `${SITE_URL}/brand/alcateia-simbolo-preto.svg`,
  telephone: PHONE_TEL,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: "Rio de Janeiro",
    addressRegion: "RJ",
    postalCode: ADDRESS.postalCode,
    addressCountry: "BR",
  },
  areaServed: ["Freguesia", "Jacarepaguá"],
  hasMap: MAPS_URL,
  sameAs: [INSTAGRAM_URL, BOOKSY_URL],
  potentialAction: { "@type": "ReserveAction", target: BOOKSY_URL },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "16:00" },
  ],
  // the larger public sample (Booksy); update in src/lib/ratings.ts
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: RATINGS.booksy.score,
    reviewCount: RATINGS.booksy.count,
    bestRating: 5,
  },
};

// Only the shop's own photos. Instagram files are 480–512px wide: kept at or under that size.
const CUTS: Work[] = [
  { id: "barba", src: "/images/alcateia-site-corte-barba-crop.webp", alt: "Cliente com barba desenhada e degradê, parede de tijolo vermelho ao fundo", caption: "Barba no desenho", width: 1000, height: 1290 },
  { id: "degrade", src: "/images/alcateia-ig-04-corte-degrade-barba.jpg", alt: "Cliente de perfil com degradê baixo e barba feita", caption: "Degradê e barba", width: 480, height: 640 },
  { id: "infantil", src: "/images/alcateia-ig-10-corte-infantil.jpg", alt: "Menino com corte degradê, de perfil", caption: "Corte infantil", width: 512, height: 640 },
  { id: "grisalho", src: "/images/alcateia-ig-08-corte-barba-grisalho.jpg", alt: "Cliente grisalho com cabelo e barba alinhados", caption: "Cabelo e barba", width: 512, height: 640 },
  { id: "andamento", src: "/images/alcateia-ig-12-capa-corte-em-andamento.jpg", alt: "Barbeiro trabalhando num corte em andamento", caption: "Na cadeira", width: 360, height: 640 },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#conteudo" className="btn-red label sr-only z-[100] px-5 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Pular para o conteúdo
      </a>
      <ReadingProgress />
      <CustomCursor />
      <Header />

      <main id="conteudo">
        <Hero />
        <ScrollMarquee items={["Corte", "Barba", "Corte infantil", `Desde ${SINCE}`, "Entre para a Alcateia"]} />
        <Manifesto />
        <House />
        <Services />

        <section id="resultados" aria-labelledby="resultados-title" className="relative bg-ink">
          <div className="mx-auto max-w-[92rem] px-5 py-28 sm:px-10 lg:py-40">
            <div className="mb-16 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="label flex items-center gap-3 text-mist">
                  <span className="text-red-label">04</span>
                  <span aria-hidden="true" className="h-px w-8 bg-current" />
                  <span>Resultados</span>
                </p>
                <SplitTitle id="resultados-title" text="Feito na *cadeira.*" accent="text-red-hot" className="mt-6 text-[clamp(3rem,8.5vw,7.5rem)] text-paper" />
              </div>
              <Reveal className="flex flex-col items-start gap-4 lg:col-span-4 lg:col-start-9">
                <p className="text-lg text-paper/75">Cliente de verdade, corte de verdade. Toque numa foto pra ver grande.</p>
                <InstagramButton className="text-paper" />
              </Reveal>
            </div>
            <WorkGallery works={CUTS} />
          </div>
        </section>

        <Reviews />
        <Location />
        <FinalCTA />
      </main>

      <footer className="border-t border-rule bg-ink pb-32 md:pb-16">
        <div className="mx-auto grid max-w-[92rem] gap-10 px-5 pt-16 sm:px-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <Lockup className="text-[1.8rem] text-paper" />
            <p className="label mt-5 text-mist">Desde {SINCE} · Tradição que evolui</p>
          </div>
          <dl className="grid gap-8 text-base sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
            <div>
              <dt className="label text-mist">Instagram</dt>
              <dd className="mt-3">
                <InstagramButton className="text-paper" />
              </dd>
            </div>
            <div>
              <dt className="label text-mist">WhatsApp</dt>
              <dd className="mt-1 flex flex-col">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-red underline-offset-4">
                  <WhatsAppIcon className="size-5" /> {PHONE_DISPLAY}
                </a>
                <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-red underline-offset-4">
                  <PhoneIcon className="size-5" /> Ligar
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-mist">Endereço</dt>
              <dd className="mt-3 leading-relaxed">
                {ADDRESS.street}, {ADDRESS.district}, {ADDRESS.city} - {ADDRESS.region}, {ADDRESS.postalCode}
              </dd>
            </div>
            <div>
              <dt className="label text-mist">Horário</dt>
              <dd className="mt-3">
                <ul className="space-y-1">
                  {HOURS.map((h) => (
                    <li key={h.label}>
                      <span className="font-semibold">{h.label}:</span> {h.time}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
        <p className="label mx-auto mt-14 max-w-[92rem] px-5 text-mist sm:px-10">© 2026 Barbearia Alcateia · Freguesia, Jacarepaguá</p>
      </footer>

      <ContactDock />
    </>
  );
}
