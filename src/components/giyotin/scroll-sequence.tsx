"use client";
import { useEffect, useRef } from "react";
import styles from "./scroll-sequence.module.css";

function GlassPanel({ depth }: { depth: number }) {
  const x = 54 + depth * 3;
  const width = 492 - depth * 6;
  return (
    <>
      <rect x={x} y="9" width={width} height="204" fill="url(#giyotin-glass)" stroke="#b9d3de" strokeOpacity=".45" strokeWidth="1.3" />
      <path d={`M ${x + 22} 12 L ${x + 110} 12 L ${x + 48} 211 L ${x + 10} 211 Z`} fill="url(#giyotin-reflection)" />
      <path d={`M ${x + width - 56} 13 L ${x + width - 40} 13 L ${x + width - 110} 211 L ${x + width - 124} 211 Z`} fill="#e8f4fa" opacity=".055" />
      <rect x={x - 3} y="0" width={width + 6} height="13" rx="1.5" fill="url(#giyotin-metal)" stroke="#89959e" strokeWidth=".8" />
      <path d={`M ${x} 2 H ${x + width}`} stroke="#c9d0d6" strokeOpacity=".7" />
      <rect x={x - 2} y="211" width={width + 4} height="7" rx="1" fill="url(#giyotin-metal)" stroke="#59636d" strokeWidth=".7" />
      <path d={`M ${x + 1} 15 V 209 M ${x + width - 1} 15 V 209`} stroke="#b9d3de" strokeOpacity=".36" />
    </>
  );
}

export default function GiyotinScrollSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const upperRef = useRef<SVGGElement>(null);
  const middleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const section = sectionRef.current, track = trackRef.current, scene = sceneRef.current, product = productRef.current;
    const upper = upperRef.current, middle = middleRef.current;
    if (!section || !track || !scene || !product || !upper || !middle || !("IntersectionObserver" in window)) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false, raf = 0, disposed = false;
    let measuredWidth = -1;
    const measure = (force = false) => {
      if (!force && innerWidth === measuredWidth) return;
      measuredWidth = innerWidth;
      // Freeze layout lengths in px. Toolbar-only height changes must not stretch
      // the scroll track, resize the product or change its scroll progress.
      for (const name of ["--scene-height", "--product-height", "--scroll-distance"]) section.style.removeProperty(name);
      const sceneHeight = scene.offsetHeight;
      const productHeight = product.offsetHeight;
      const distance = track.offsetHeight - sceneHeight;
      section.style.setProperty("--scene-height", `${sceneHeight}px`);
      section.style.setProperty("--product-height", `${productHeight}px`);
      section.style.setProperty("--scroll-distance", `${Math.max(1, distance)}px`);
    };
    const draw = (progress: number) => {
      // The upper sash leads; halfway through it picks up the middle sash.
      // Closed edges meet at y=72/290/508/726 with no open strip.
      upper.setAttribute("transform", `translate(0 ${(500 - 428 * progress).toFixed(3)})`);
      middle.setAttribute("transform", `translate(0 ${(504 - 214 * Math.max(0, 2 * progress - 1)).toFixed(3)})`);
      section.dataset.progress = progress.toFixed(4);
    };
    const update = () => {
      raf = 0;
      if (disposed || reduced.matches || !near) return;
      const top = parseFloat(getComputedStyle(section).getPropertyValue("--pin-top"));
      const travel = track.offsetHeight - scene.offsetHeight;
      const raw = Math.max(0, Math.min(1, (top - track.getBoundingClientRect().top) / Math.max(1, travel)));
      // Initial open hold, movement, then 22% of the pin distance fully closed.
      draw(Math.max(0, Math.min(1, (raw - .1) / .68)));
    };
    const schedule = () => { if (near && !reduced.matches && !disposed && !raf) raf = requestAnimationFrame(update); };
    const configure = () => {
      section.dataset.motion = reduced.matches ? "false" : "true";
      cancelAnimationFrame(raf); raf = 0;
      if (reduced.matches) draw(1);
      else { measure(true); draw(0); schedule(); }
    };
    const onResize = () => {
      if (!reduced.matches) measure();
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) schedule();
      else { cancelAnimationFrame(raf); raf = 0; }
    });
    observer.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    reduced.addEventListener("change", configure);
    configure();
    return () => {
      disposed = true; cancelAnimationFrame(raf); observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      reduced.removeEventListener("change", configure);
    };
  }, []);

  return (
    <section id="nasil-calisir" ref={sectionRef} aria-labelledby="giyotin-hareket-baslik" className={styles.section}>
      <div className={styles.headingSurface}>
        <div className={styles.heading}>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-orange-400">Hareketi yakından görün</p>
          <h2 id="giyotin-hareket-baslik" className="text-3xl font-black sm:text-4xl md:text-5xl">Giyotin cam nasıl çalışır?</h2>
          <p className="mt-5 text-base leading-7 text-neutral-300 sm:text-lg">Motorlu mekanizma, cam panelleri dikey olarak yükseltip alçaltır. Açıklığı kumandayla ihtiyacınıza göre ayarlarsınız.</p>
          <p className="mt-4 text-sm font-bold leading-6 text-orange-300">Aşağı kaydırın, camın yükselişini izleyin. Yukarı kaydırarak hareketi geri alın.</p>
        </div>
      </div>
      <div ref={trackRef} className={styles.track} data-giyotin-track>
        <div ref={sceneRef} className={styles.scene} data-giyotin-scene>
          <div className={styles.inner}>
            <div ref={productRef} className={styles.product} data-giyotin-product>
            <svg className={styles.svg} viewBox="20 18 560 718" width="560" height="718" role="img" aria-labelledby="giyotin-svg-title giyotin-svg-desc">
              <title id="giyotin-svg-title">Üç panelli motorlu giyotin cam</title>
              <desc id="giyotin-svg-desc">Cepheden temsili ürün çizimi: üst motor kutusu ve yan raylar sabittir. İki hareketli cam, alt sabit camın hizasından başlayıp sırayla yükselerek açıklığı tamamen kapatır.</desc>
              <defs>
                <linearGradient id="giyotin-metal" x1="0" x2="1"><stop stopColor="#525c65"/><stop offset=".12" stopColor="#30383f"/><stop offset=".75" stopColor="#1a2026"/><stop offset="1" stopColor="#5f6b76"/></linearGradient>
                <linearGradient id="giyotin-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c1e3ed" stopOpacity=".18"/><stop offset=".45" stopColor="#e2f3f8" stopOpacity=".035"/><stop offset="1" stopColor="#81b6c7" stopOpacity=".14"/></linearGradient>
                <linearGradient id="giyotin-reflection"><stop stopColor="white" stopOpacity=".14"/><stop offset="1" stopColor="white" stopOpacity=".01"/></linearGradient>
              </defs>
              <g data-part="fixed-panel" transform="translate(0 508)"><GlassPanel depth={0}/></g>
              <g ref={middleRef} data-part="middle-panel" transform="translate(0 290)"><GlassPanel depth={1}/></g>
              <g ref={upperRef} data-part="upper-panel" transform="translate(0 72)"><GlassPanel depth={2}/></g>
              <g data-part="frame">
                <rect x="27" y="56" width="27" height="674" rx="2" fill="url(#giyotin-metal)" stroke="#78858f"/>
                <rect x="546" y="56" width="27" height="674" rx="2" fill="url(#giyotin-metal)" stroke="#78858f"/>
                <path d="M49 72 V722 M551 72 V722" stroke="#b3bfc6" strokeOpacity=".6" strokeWidth="1"/>
                <path d="M43 73 V722 M557 73 V722" stroke="#0a1015" strokeWidth="3"/>
                <rect x="24" y="22" width="552" height="50" rx="3" fill="url(#giyotin-metal)" stroke="#9aa5ae" strokeWidth="1.2"/>
                <path d="M30 27 H570 M30 65 H570" stroke="#b9c3cc" strokeOpacity=".45"/>
                <rect x="26" y="722" width="548" height="9" rx="1.5" fill="url(#giyotin-metal)" stroke="#75838e"/>
                <circle cx="37" cy="47" r="2" fill="#aeb9c1"/><circle cx="563" cy="47" r="2" fill="#aeb9c1"/>
              </g>
            </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
