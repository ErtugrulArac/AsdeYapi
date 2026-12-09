import { Info } from "lucide-react";
import ConversionLink from "./conversion-link";
import { CAM_BALKON_WHATSAPP_URL } from "./data";

const glassTypes = [
  {
    title: "8 mm temperli tek cam",
    description: "8 mm, tek bir cam levhanın kalınlığını ifade eder. Açılır kapanır bir balkon veya kafe cephesi isteyen, cam yüzeyinde ısı yalıtımına daha az öncelik veren müşteriler için değerlendirilen bir seçenektir.",
  },
  {
    title: "Çift camlı giyotin",
    description: "İki cam tabakası arasındaki kapalı boşluk, cam yüzeyinden ısı geçişini azaltmaya yardımcı olur. Serin havalarda da oturmak istediğiniz kapalı bir teras için cam seçerken bu nedenle çift camı konuşuruz.",
  },
] as const;

export default function InsulatedGlassSection() {
  return (
    <section
      id="kullanim"
      aria-labelledby="kullanim-baslik"
      className="scroll-mt-40 bg-black px-4 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="min-w-0">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-orange-400">
              Kullanımınıza göre cam seçimi
            </p>
            <h2 id="kullanim-baslik" className="text-3xl font-black sm:text-4xl md:text-5xl">
              Hangi giyotin cam size uygun?
            </h2>
            <p className="mt-6 text-base leading-8 text-neutral-300">
              Önce alanı nasıl kullanmak istediğinizi konuşuyoruz. Cam yüzeyinde ısı
              yalıtımı beklentiniz, tek cam ile çift cam arasındaki seçimde yol gösterir.
            </p>
            <p className="mt-5 text-sm leading-7 text-neutral-300">
              Mekânın toplam konforunda camın yanında sistemin kapanışı, çatı, duvarlar
              ve diğer yüzeyler de etkilidir.
            </p>
          </div>
          <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#171717] shadow-2xl">
            {glassTypes.map((item) => (
              <article key={item.title} className="border-b border-white/10 p-5 last:border-b-0 sm:p-6">
                <h3 className="text-xl font-extrabold leading-7 text-orange-300">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-200 sm:text-base">{item.description}</p>
              </article>
            ))}
            <p className="border-t border-white/10 bg-white/5 p-5 text-sm leading-7 text-neutral-300 sm:p-6">
              Bu iki cam yapısının cephenizde kullanılabilirliğini ve sistemimizin
              uygun cam seçeneklerini görüşmede netleştiriyoruz.
            </p>
          </div>
        </div>
        <aside className="mt-8 flex gap-4 rounded-2xl border border-orange-400/30 bg-orange-400/10 p-5 sm:p-6">
          <Info className="mt-1 size-5 shrink-0 text-orange-400" aria-hidden="true" />
          <div className="min-w-0">
            <h3 className="text-xl font-extrabold leading-7">Silinebilir giyotin cam nasıl temizlenir?</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-200 sm:text-base">
              Silinebilirlik, camın tek ya da çift cam olmasından ayrı bir özelliktir:
              buna uygun mekanizma, dış cam yüzeyine içeriden erişmeye imkân verir.
              Üst katta veya dışarıdan ulaşılması zor bir cephede temizlik için bu erişim önemlidir.
            </p>
            <p className="mt-3 text-sm leading-7 text-neutral-200 sm:text-base">
              Her giyotin sisteminde bu özellik bulunmaz. İçeriden temizlik ihtiyacınızı
              görüşmede belirtin; sunabildiğimiz modelin dış yüzeye erişim özelliğini
              birlikte teyit edelim. Temizlik, kullanılan sistemin bakım talimatına göre yapılmalıdır.
            </p>
          </div>
        </aside>
        <ConversionLink
          href={CAM_BALKON_WHATSAPP_URL}
          conversion="cam-balkon-quote-click"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-orange-600 px-6 py-3 font-bold text-white transition hover:bg-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          Cam Seçimini Görüşelim
        </ConversionLink>
      </div>
    </section>
  );
}
