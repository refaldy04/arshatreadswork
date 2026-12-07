"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioItem } from "@/data/portfolio";

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const [selected, setSelected] = useState("Semua");
  const categories = ["Semua", ...new Set(items.map((item) => item.category))];
  const filtered = selected === "Semua" ? items : items.filter((item) => item.category === selected);
  return <>
    {categories.length > 2 && <div className="gallery-filters" aria-label="Filter galeri">{categories.map((category) => <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>)}</div>}
    <div className="portfolio-grid">{filtered.map((item) => <article className="portfolio-item" key={item.id}><div className="portfolio-photo"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
  </>;
}
