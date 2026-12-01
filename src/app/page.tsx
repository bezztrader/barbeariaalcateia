import { Lockup } from "@/components/brand";
import { ContactDock, InstagramButton } from "@/components/cta";
import { CutReel, CutsShowcase } from "@/components/cuts";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Manifesto } from "@/components/manifesto";
import { CustomCursor, ReadingProgress, ScrollMarquee } from "@/components/motion";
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
        <CutsShowcase />
        <CutReel />
        <House />
        <Services />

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
