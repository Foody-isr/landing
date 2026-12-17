const paths = {
  account: "M15.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM4.5 20a7.5 6.5 0 0 1 15 0",
  support: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 9a2.5 2.5 0 1 1 3.6 2.25c-.8.4-1.1.8-1.1 1.8V14m0 2.5h.01",
  coffee: "M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 9h1.5a3 3 0 0 1 0 6h-2M3 21h16M8 3v2m5-2v2",
  pizza: "M3 21 7 3a19 19 0 0 1 14 14L3 21Zm3.2-14A15 15 0 0 1 17 18M9.5 11h.1m2.4 4h.1m-4 1h.1",
  quick: "M3 10a9 7 0 0 1 18 0H3ZM3 13h5l4 2 4-2h5M3 16.5h18v1A3 3 0 0 1 18 20.5H6a3 3 0 0 1-3-3Z",
  bread: "M3 14a9 9 0 0 1 18 0v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3ZM7 7l2 4m3-6 2 5",
  search: "m21 21-5-5M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z",
  sparkles: "m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z",
  chat: "M4 4h16v13H9l-5 4V4Zm5 5h6m-6 4h4",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4m-7 1v3h3m4 0h.1m0-7h.1",
  truck: "M2 5h12v12H8m-5 0H2V5M14 9h4l4 4v4h-2m-4 0h-2M4 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  calculator: "M4 2h16v20H4Z M8 6h8v3H8ZM8 13h.4m3.6 0h.4m3.6 0h.4M8 17h.4m3.6 0h.4m3.6 0h.4",
  heart: "M12 21L3 12C-2 5 7-1 12 6 17-1 26 5 21 12Z",
  link: "M9 8l4-4a5 5 0 0 1 7 7l-4 4M15 16l-4 4a5 5 0 0 1-7-7l4-4M8 16l8-8",
  reset: "M3 10a9 9 0 1 1 2 8M3 3v7h7",
  up: "M12 20V4m-6 6 6-6 6 6",
  tag: "m3 3 9 0 9 9-9 9-9-9V3Zm4 4h.01",
  users: "M16 21v-3a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v3M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9 1a4 4 0 0 1 0 8m1 3a4 4 0 0 1 3 4v2",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2",
  receipt: "M5 3h14v19l-3-2-4 2-4-2-3 2V3Zm4 5h6m-6 4h6m-6 4h3",
  table: "M3 7h18v5H3zM5 12v9m14-9v9M6 3h12",

  cloud: "M7 18a5 5 0 1 1 1-9 6 6 0 0 1 11-1 5 5 0 0 1 0 10H7Z",
  tablet: "M5 2h14v20H5zM10 18h4",
  printer: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0V5Zm-3 7a6 6 0 0 0 12 0M12 18v4m-3 0h6",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  chevron: "m6 9 6 6 6-6",
  check: "m5 12 4 4L19 6",
  pos: "M4 3h16v13H4zM9 16v5m6-5v5M7 21h10M7 7h4m-4 4h7",
  kitchen: "M4 10h16v10H4zM3 6h18M8 3v3m8-3v3M8 14h8",
  shop: "m3 9 2-6h14l2 6M3 9v3a3 3 0 0 0 5 2 3 3 0 0 0 4 0 3 3 0 0 0 4 0 3 3 0 0 0 5-2V9M5 15v6h14v-6M9 21v-5h6v5",
  restaurant: "M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3v18m0-9h4V3c-3 0-4 3-4 9Z",
  chain: "M3 14h6v7H3zM15 14h6v7h-6zM9 3h6v6H9zM12 9v3M6 14v-2h12v2",
  card: "M3 5h18v14H3zM3 9h18M6 15h4",
  globe:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z",
  chart: "M4 3v18h17M8 16v-4m5 4V8m5 8V5",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "m6 6 12 12M6 18 18 6",
} as const;

/** Decorative icons sharing a single visual vocabulary. */
export default function Icon({
  name,
  className = "",
}: {
  name: keyof typeof paths;
  className?: string;
}) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
