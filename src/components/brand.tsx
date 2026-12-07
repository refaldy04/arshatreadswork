import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="arshatreadswork, beranda">
    <svg width="33" height="40" viewBox="0 0 33 40" fill="none" aria-hidden="true"><path d="m5 30 13-23c2-4 7-2 5 2L10 32c-3 5-7 2-5-2Z" stroke="currentColor" strokeWidth="1.8"/><path d="m17 13 4-7M7 35c10 8 25-1 22-12-2-8-12-9-15-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
    <span className="brand-name">arsha<span>treadswork</span><small>MAKLUN & CUSTOM JAHIT</small></span>
  </Link>;
}
