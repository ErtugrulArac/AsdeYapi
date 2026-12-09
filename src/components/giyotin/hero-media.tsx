"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import baseStyles from "../cambalkon/hero-media.module.css";
import localStyles from "./hero-media.module.css";
const styles = {
  media: baseStyles.media + " " + localStyles.media,
  video: baseStyles.video + " " + localStyles.video,
  visible: baseStyles.visible,
  shade: baseStyles.shade,
  control: baseStyles.control,
};

type Connection = EventTarget & {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
};

type VideoFrameElement = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: () => void) => number;
  cancelVideoFrameCallback?: (id: number) => void;
};

/** The server renders the LCP poster; no video URL is exposed until eligible. */
export default function GiyotinHeroMedia() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<VideoFrameElement>(null);
  const userPaused = useRef(false);
  const retryPlayback = useRef<() => void>(() => {});
  const [hasFrame, setHasFrame] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const media = mediaRef.current;
    const video = videoRef.current;
    if (!media || !video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dataSaver = window.matchMedia("(prefers-reduced-data: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    let disposed = false;
    let inView = media.getBoundingClientRect().bottom > 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;
    let frame: number | undefined;
    let generation = 0;
    let failed = false;
    let blocked = false;
    let playPending = false;
    let loadFallbackReady = false;

    const eligible = () => !motion.matches && !dataSaver.matches && !connection?.saveData &&
      !["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "") &&
      !(typeof connection?.downlink === "number" && connection.downlink < 1.5);

    const canRun = () => !disposed && eligible() && inView &&
      document.visibilityState === "visible" && !userPaused.current && !failed && !blocked;

    const cancelPending = () => {
      clearTimeout(timer);
      timer = undefined;
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      idle = undefined;
    };

    const showPoster = () => {
      if (frame !== undefined) video.cancelVideoFrameCallback?.(frame);
      frame = undefined;
      setHasFrame(false);
      setPlaying(false);
    };

    const attemptPlay = () => {
      if (!canRun() || playPending) return;
      const current = generation;
      playPending = true;
      video.play().catch((error: unknown) => {
        if (disposed || current !== generation || !canRun()) return;
        const name = error instanceof DOMException || error instanceof Error ? error.name : "";
        // A visibility change can interrupt play() on mobile; it is retryable.
        if (name === "AbortError") return;
        if (name === "NotSupportedError") { onError(); return; }
        blocked = true;
        setAutoplayBlocked(true);
        showPoster();
      }).finally(() => {
        if (current === generation) playPending = false;
      });
    };

    const setSource = () => {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.src = "/images/giyotin/hero-10-20.mp4";
      attemptPlay();
    };

    const start = () => {
      if (!canRun() || video.getAttribute("src")) return;
      // The supplied H.264 MP4 has its metadata at the start of the file.
      // Prefer it for inline mobile playback; request only one format at a time.
      if (video.canPlayType("video/mp4")) setSource();
    };

    const schedule = () => {
      if (!canRun() || (document.readyState !== "complete" && !loadFallbackReady)) return;
      if (video.getAttribute("src")) {
        if (video.paused) attemptPlay();
        return;
      }
      if (timer !== undefined || idle !== undefined) return;
      // Unknown connection (including Safari): extra poster-first delay.
      timer = setTimeout(() => {
        timer = undefined;
        const poster = media.querySelector("img");
        const ready = poster?.decode().catch(() => undefined) ?? Promise.resolve();
        void ready.then(() => {
          if (!canRun()) return;
          if ("requestIdleCallback" in window) {
            idle = window.requestIdleCallback(() => { idle = undefined; start(); }, { timeout: 2000 });
          } else start();
        });
      }, connection?.effectiveType || typeof connection?.downlink === "number" ? 800 : 1800);
    };

    const reconcile = () => {
      cancelPending();
      if (!eligible()) {
        generation++;
        playPending = false;
        blocked = false;
        setAutoplayBlocked(false);
        video.pause();
        video.removeAttribute("src");
        video.load();
        showPoster();
      } else if (!canRun()) {
        generation++;
        playPending = false;
        video.pause();
      }
      else schedule();
    };

    const onPlaying = () => {
      if (!canRun()) { video.pause(); return; }
      const reveal = () => {
        if (!canRun() || video.paused || video.readyState < 2) return;
        setHasFrame(true);
        setPlaying(true);
      };
      if (video.requestVideoFrameCallback) frame = video.requestVideoFrameCallback(reveal);
      else reveal();
    };
    const onPause = () => { if (!disposed) setPlaying(false); };
    const onError = () => {
      if (disposed || !video.getAttribute("src")) return;
      generation++;
      playPending = false;
      showPoster();
      failed = true;
      blocked = false;
      setAutoplayBlocked(false);
    };

    retryPlayback.current = () => {
      if (disposed || !eligible() || !inView || document.visibilityState !== "visible" || failed) return;
      userPaused.current = false;
      blocked = false;
      setAutoplayBlocked(false);
      attemptPlay();
    };

    // A stalled analytics request must not hold window.load open indefinitely.
    // The poster must still decode before video fetching can begin.
    const loadFallback = setTimeout(() => { loadFallbackReady = true; schedule(); }, 4000);
    const onPageLoad = () => { clearTimeout(loadFallback); schedule(); };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      reconcile();
    });
    observer.observe(media);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("error", onError);
    motion.addEventListener("change", reconcile);
    dataSaver.addEventListener("change", reconcile);
    connection?.addEventListener("change", reconcile);
    document.addEventListener("visibilitychange", reconcile);
    window.addEventListener("load", onPageLoad);
    schedule();

    return () => {
      disposed = true;
      generation++;
      retryPlayback.current = () => {};
      clearTimeout(loadFallback);
      cancelPending();
      observer.disconnect();
      if (frame !== undefined) video.cancelVideoFrameCallback?.(frame);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("error", onError);
      motion.removeEventListener("change", reconcile);
      dataSaver.removeEventListener("change", reconcile);
      connection?.removeEventListener("change", reconcile);
      document.removeEventListener("visibilitychange", reconcile);
      window.removeEventListener("load", onPageLoad);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      userPaused.current = true;
      video.pause();
    } else retryPlayback.current();
  };

  return (
    <>
      <div ref={mediaRef} className={styles.media}>
        <Image
          src="/images/giyotin/hero-poster.webp"
          unoptimized
          alt="Motorlu giyotin cam montajından gündüz görünümü"
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 480px, 100vw"
          className={localStyles.poster}
        />
        <video
          ref={videoRef}
          className={`${styles.video} ${hasFrame ? styles.visible : ""}`}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
      <div className={styles.shade} aria-hidden="true" />
      {(hasFrame || autoplayBlocked) && (
        <button
          type="button"
          className={styles.control}
          onClick={togglePlayback}
          aria-label={playing ? "Arka plan videosunu duraklat" : "Arka plan videosunu oynat"}
        >
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{playing ? "Duraklat" : "Oynat"}</span>
        </button>
      )}
    </>
  );
}
