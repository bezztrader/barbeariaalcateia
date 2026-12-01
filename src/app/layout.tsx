import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Barlow_Condensed } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./hero.css";

const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });
const barlow = Barlow_Condensed({ variable: "--font-barlow", subsets: ["latin"], weight: ["600", "700"], display: "swap" });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });

const title = "Barbearia Alcateia · Barbearia na Freguesia, Jacarepaguá · Desde 2017";
const description =
  "Barbearia na Freguesia, Jacarepaguá, desde 2017. Corte adulto, corte infantil, barba e sobrancelha com os irmãos Tom e Érika. Agende pelo Booksy.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["barbearia Jacarepaguá", "barbearia Freguesia", "corte infantil Jacarepaguá", "barba Freguesia", "Barbearia Alcateia"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Barbearia Alcateia",
    title,
    description,
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Barbearia Alcateia, Freguesia" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#090909", colorScheme: "dark" };

// First visit of the session: flag the "metade homem, metade lobo" intro before first paint.
const PACK_SCRIPT = `try{var d=document.documentElement,m=window.matchMedia;if(!sessionStorage.getItem("alcateia-pack")&&!m("(prefers-reduced-motion: reduce)").matches){d.dataset.pack="1";sessionStorage.setItem("alcateia-pack","1");setTimeout(function(){d.dataset.pack="done"},m("(max-width: 767px)").matches?1650:2150)}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${barlow.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body className="min-h-svh">
        <script dangerouslySetInnerHTML={{ __html: PACK_SCRIPT }} />
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
