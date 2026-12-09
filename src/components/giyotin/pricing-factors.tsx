import { Blocks, Frame, Ruler } from "lucide-react";
import ConversionLink from "./conversion-link";
import { GIYOTIN_WHATSAPP_URL } from "./data";

const factors = [
  { label: "Cephenin ölçüsü ve parçaları", detail: "Cephenin eni, yüksekliği ve kaç ayrı açıklığa bölüneceği.", icon: Ruler },
  { label: "Cam ve kullanım seçenekleri", detail: "Tek cam veya çift cam seçimi ve istenen açılma/temizlik özellikleri.", icon: Frame },
  { label: "Montaj koşulları", detail: "Montaj yapılacak yüzeyler ve işin uygulama koşulları.", icon: Blocks },
] as const;

export default function CamBalkonPricingFactors() {
  return (
    <section
      id="fiyat"
      aria-labelledby="fiyat-baslik"
      className="scroll-mt-40 bg-[#f6f3ee] px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-40">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-orange-600">
              Şeffaf teklif süreci
            </p>
            <h2 id="fiyat-baslik" className="text-3xl font-black text-neutral-950 sm:text-4xl md:text-5xl">
              Giyotin cam fiyatı nasıl belirlenir?
            </h2>
            <p className="mt-6 text-base leading-8 text-neutral-700">
              Teklifimizi cephenizin ölçülerine, seçilen cam yapısına ve montaj koşullarına göre hazırlıyoruz.
              Aynı genişlikteki iki cepheden birinde birden fazla bölümün bağımsız açılması
              istendiğinde sistem düzeni ve teklif değişebilir.
            </p>
            <ConversionLink
              href={GIYOTIN_WHATSAPP_URL}
              conversion="giyotin-whatsapp-click"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-black px-6 py-3 font-bold text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              WhatsApp’tan Fotoğraf Gönder
            </ConversionLink>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {factors.map(({ label, detail, icon: Icon }) => (
                <article
                  key={label}
                  className="flex min-h-32 items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-1">
                    <h3 className="text-base font-bold leading-6 text-neutral-900">{label}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">{detail}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className="mt-6 rounded-2xl border-l-4 border-orange-500 bg-black p-6 text-white shadow-xl">
              <p className="text-base font-semibold leading-7">
                İlk görüşme için alanın fotoğrafını göndermeniz yeterli. Yaklaşık en ve yüksekliği biliyorsanız ekleyebilirsiniz. Kesin ölçüyü keşifte alıyoruz.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
