"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/seo";

const intervalMs = 5000;
const copy = {
  he: {
    pause: "השהיית המצגת",
    resume: "המשך המצגת",
    title: "יום במסעדה עם Foody",
    scenes: [
      "קופת Foody Restaurant לצד מסוף Verifone Victa Mini על מעמד בדלפק הפיצרייה",
      "בחירת מנות וקבלת תשלום בשולחן עם Foody במסוף Verifone Victa Portable",
      "הזמנות שממתינות להכנה במסך המטבח",
      "בחירת מנות בטלפון באתר ההזמנות של Foody Online",
    ],
  },
  fr: {
    pause: "Mettre le diaporama en pause",
    resume: "Reprendre le diaporama",
    title: "Un service avec Foody",
    scenes: [
      "La caisse Foody Restaurant et le Verifone Victa Mini sur pied au comptoir",
      "Sur le Verifone Victa Portable, le serveur prend la commande de la table 8 et peut l’encaisser dans Foody",
      "Les bons de commande sur l’écran en cuisine",
      "Le menu de Foody Online sur le téléphone d’un client",
    ],
  },
  en: {
    pause: "Pause slideshow",
    resume: "Resume slideshow",
    title: "A shift with Foody",
    scenes: [
      "Foody Restaurant POS beside a Verifone Victa Mini on its counter stand",
      "Taking the order for table 8 and accepting payment with Foody on the same Verifone Victa Portable",
      "Order tickets on the kitchen display",
      "The Foody Online menu on a guest’s phone",
    ],
  },
};

/** Keep the first scene visible until the next photograph has loaded. */
export default function HomeScenes({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const photos = [
    `service/register-victa-mini-${lang}`,
    `service/victa-portable-${lang}`,
    `service/tickets-${lang}`,
    `service/order-${lang}`,
  ];
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [focused, setFocused] = useState(false);
  const [{ current, previous }, setFrame] = useState({
    current: 0,
    previous: -1,
  });
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Record<number, "loaded" | "error">>({});

  function adjacent(direction: number) {
    for (let offset = 1; offset < photos.length; offset++) {
      const index = (current + direction * offset + photos.length) % photos.length;
      if (status[index] !== "error") return index;
    }
    return current;
  }

  function select(index: number) {
    if (status[index] === "loaded" && index !== current) {
      setFrame({ current: index, previous: current });
    }
  }

  function step(direction: number) {
    select(adjacent(lang === "he" ? -direction : direction));
  }

  const next = adjacent(1);
  const ready = next !== current && status[next] === "loaded";
  const unavailable = status[current] === "error";

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectMotion = () => setPlaying(!motion.matches);
    respectMotion();
    motion.addEventListener("change", respectMotion);

    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    if (root.current) observer.observe(root.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", respectMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (unavailable) {
      setFrame({ current: next, previous: -1 });
      return;
    }
    if (!playing || paused || !visible || focused) return;
    const timer = window.setTimeout(() => {
      setFrame({ current: next, previous: current });
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [playing, paused, visible, focused, ready, next, current, unavailable]);

  return (
    <div
      className="service-scenes"
      ref={root}
      role="group"
      aria-label={t.title}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      tabIndex={0}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={({ touches }) => {
        const point = touches[0];
        touch.current = touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={({ changedTouches }) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = changedTouches[0].clientX - start.x;
        const dy = changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }}
    >
      {photos.map((file, index) => (
        <Image
          key={file}
          className="service-photo"
          data-frame={
            index === current ? "active" : index === previous ? "out" : "waiting"
          }
          src={`/assets/marketing/${file}.webp`}
          alt={t.scenes[index]}
          aria-hidden={index !== current}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1920px) 50vw, 960px"
          priority={index === 0}
          fetchPriority={index === 0 ? "high" : "low"}
          onLoad={() => setStatus((s) => ({ ...s, [index]: "loaded" }))}
          onError={() => setStatus((s) => ({ ...s, [index]: "error" }))}
        />
      ))}
      <div className="scene-toolbar">
        {playing && (
          <button
            type="button"
            className="scene-toggle"
            aria-label={paused ? t.resume : t.pause}
            onClick={() => {
              setPaused(!paused);
              setFocused(false);
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <path d={paused ? "M4 2v12l10-6z" : "M3 2h3v12H3zM10 2h3v12h-3z"} />
            </svg>
          </button>
        )}
        <div className="scene-controls">
          {t.scenes.map((label, index) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-pressed={index === current}
              disabled={status[index] !== "loaded"}
              onClick={() => select(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
