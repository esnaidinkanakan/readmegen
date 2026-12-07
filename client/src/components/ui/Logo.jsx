export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--accent)" />
      <path d="M8 22V10h2.6l3.4 4.6L17.4 10H20v12h-2.7v-7.6L14 18.8l-3.3-4.4V22z" fill="var(--accent-ink)" />
      <path
        d="M24.5 16v6M22 19.5l2.5 2.5 2.5-2.5"
        stroke="var(--accent-ink)"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
