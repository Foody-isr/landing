"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Lang } from "@/lib/seo";
import Icon from "./Icon";
import styles from "./Hospitality.module.css";

type Props = {
  lang: Lang;
  tabletAlt: string;
  guestAlt: string;
  guestLabel: string;
  enlarge: string;
  close: string;
};

export default function TableScreens({ lang, tabletAlt, guestAlt, guestLabel, enlarge, close }: Props) {
  const screens = [
    { kind: "pos", label: "Foody POS", alt: tabletAlt, width: 2048, height: 1536 },
    { kind: "guest", label: guestLabel, alt: guestAlt, width: 780, height: 1564 },
  ] as const;

  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof screens)[number] | null>(null);
  const path = (kind: "pos" | "guest") => "/assets/product/table-service/" + kind + "-" + lang + ".png";

  return (
    <>
      {screens.map(screen => (
        <a
          key={screen.kind}
          className={styles.tableScreen}
          href={path(screen.kind)}
          aria-haspopup="dialog"
          aria-label={enlarge + " · " + screen.label}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !dialog.current?.showModal) return;
            event.preventDefault();
            setActive(screen);
            dialog.current.showModal();
          }}
        >
          <Image src={path(screen.kind)} alt={screen.alt} width={screen.width} height={screen.height} unoptimized />
          <span>{screen.label}<Icon name="search" /></span>
        </a>
      ))}
      <dialog
        className="showcase-zoom"
        ref={dialog}
        aria-label={active?.label ?? enlarge}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <span>{active?.label}</span>
          <button type="button" aria-label={close} onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
        {active && (
          <a href={path(active.kind)} target="_blank" rel="noopener noreferrer">
            <Image src={path(active.kind)} alt={active.alt} width={active.width} height={active.height} unoptimized loading="eager" />
          </a>
        )}
      </dialog>
    </>
  );
}
