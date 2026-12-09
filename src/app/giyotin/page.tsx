import type { Metadata } from "next";
import GiyotinHeroMedia from "@/components/giyotin/hero-media";
import { GIYOTIN_WHATSAPP_URL } from "@/components/giyotin/data";
import heroStyles from "@/components/cambalkon/hero-media.module.css";
import { ArrowDown, CheckCircle2, Phone } from "lucide-react";
import { Outfit } from "next/font/google";
import Wp from "@/components/giyotin/contact-links";
import CamBalkonFaq from "@/components/giyotin/faq";
import CamBalkonFinalCta from "@/components/giyotin/final-cta";
import CamBalkonGallery from "@/components/giyotin/gallery";
import InsulatedGlassSection from "@/components/giyotin/insulated-glass-section";
import CamBalkonPricingFactors from "@/components/giyotin/pricing-factors";
import CamBalkonStartingPrices from "@/components/giyotin/starting-prices";
import CamBalkonProcess from "@/components/giyotin/process";
import CamBalkonQuickNav from "@/components/giyotin/quick-nav";
import CamBalkonSystems from "@/components/giyotin/scroll-sequence";
import ConversionLink from "@/components/giyotin/conversion-link";
import { CONTACT } from "@/lib/contact";


const outfit = Outfit({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700", "800", "900"] });
const title = "Bursa Motorlu Giyotin Cam | Ölçüye Özel Üretim – Asde Yapı";
const description = "Bursa’da ölçüye özel motorlu giyotin cam üretimi ve montajı yapıyoruz. Teklif için balkon, teras veya işletmenizin fotoğrafını WhatsApp’tan gönderin.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://asdeyapi.com/giyotin" },
  openGraph: { title, description, url: "https://asdeyapi.com/giyotin", siteName: "Asde Yapı", locale: "tr_TR", type: "website",
    images: [{ url: "/images/giyotin/social.jpg", width: 1200, height: 630, alt: "Asde Yapı motorlu giyotin cam uygulaması" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/giyotin/social.jpg"] },
};

export default function GiyotinPage() {
  return (
    <main className={`${outfit.className} w-full overflow-x-clip bg-white`}>
      <Wp />

      <section className={`${heroStyles.hero} relative flex min-h-[680px] items-center justify-center overflow-hidden px-4 pb-20 pt-36 text-center sm:min-h-[760px]`}>
        <GiyotinHeroMedia />
        <div className={`${heroStyles.content} relative mx-auto max-w-5xl text-white`}>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.28em] text-orange-400 sm:text-base">
            ÖLÇÜYE ÖZEL ÜRETİM
          </p>
          <h1 className="text-4xl font-black leading-tight drop-shadow-xl sm:text-5xl md:text-6xl lg:text-7xl">
            Bursa Motorlu Giyotin Cam Sistemleri
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-neutral-200 sm:text-lg sm:leading-8 md:text-xl">
            Bursa’da balkon, teras ve işletmeler için ölçüye özel motorlu giyotin cam üretiyor ve montajını yapıyoruz. Cam panelleri kumandayla indirip kaldırarak açıklığı istediğiniz seviyede ayarlayabilirsiniz.
          </p>
          <ul className="mt-6 hidden flex-wrap justify-center gap-3 text-sm font-semibold text-white sm:flex">
            {["Kumandalı Kullanım", "Özel Ölçü", "Bursa’da Uygulama"].map((label) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2">
                <CheckCircle2 className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ConversionLink
              href={CONTACT.tel}
              conversion="giyotin-phone-click"
              googleAdsConversion
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-orange-600 px-7 py-3 font-bold text-white shadow-lg transition hover:bg-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Phone className="size-5" aria-hidden="true" />
              Keşif İçin Ara
            </ConversionLink>
            <ConversionLink
              href={GIYOTIN_WHATSAPP_URL}
              conversion="giyotin-whatsapp-click"
              googleAdsConversion
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/60 bg-white/10 px-7 py-3 font-bold text-white backdrop-blur transition hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Fotoğraf Gönder
            </ConversionLink>
          </div>
        </div>
        <a
          href="#uygulamalar"
          aria-label="Giyotin cam galeri bölümüne ilerle"
          className="absolute bottom-7 left-1/2 flex size-11 -translate-x-1/2 animate-bounce items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          <ArrowDown className="size-5" aria-hidden="true" />
        </a>
      </section>

      <CamBalkonQuickNav />
      <CamBalkonGallery />
      <CamBalkonSystems />
      <CamBalkonPricingFactors />
      <InsulatedGlassSection />
      <CamBalkonProcess />
      <CamBalkonStartingPrices />
      <CamBalkonFaq />
      <CamBalkonFinalCta />
    </main>
  );
}
