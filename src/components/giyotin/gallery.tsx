import Image from "next/image";

const images = [
  { src: "/images/giyotin/villa-veranda.webp", alt: "Modern villada giyotin camlı veranda", width: 1536, height: 1024 },
  { src: "/images/giyotin/kose-balkon.webp", alt: "Apartman köşesinde antrasit cam balkon", width: 1254, height: 1254 },
  { src: "/images/giyotin/teras-0094.webp", alt: "Gece terasta yükseltilmiş giyotin cam paneller", width: 828, height: 901 },
  { src: "/images/giyotin/teras-0095.webp", alt: "Aynı terasta aşağı indirilmiş giyotin cam paneller", width: 828, height: 951 },
] as const;

export default function CamBalkonGallery() {
  return (
    <section
      id="uygulamalar"
      aria-labelledby="uygulamalar-baslik"
      className="scroll-mt-40 bg-white px-4 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 id="uygulamalar-baslik" className="text-3xl font-black text-neutral-950 sm:text-4xl md:text-5xl">
            Giyotin Cam Galerisi
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {images.map((item) => (
            <figure
              key={item.src}
              className="self-start overflow-hidden rounded-3xl bg-neutral-100 shadow-sm lg:col-span-3"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 639px) 100vw, 50vw"
                loading="lazy"
                className="block h-auto w-full object-contain"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
