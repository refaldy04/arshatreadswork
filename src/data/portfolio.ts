export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
};

// Tambahkan hanya hasil produksi asli yang telah mendapat izin publikasi.
export const portfolio: PortfolioItem[] = [];

export const referenceImages = {
  hero: { src: "/images/atelier.jpg", alt: "Foto referensi tangan penjahit mengarahkan kain pada mesin jahit" },
  detail: { src: "/images/stitch-detail.jpg", alt: "Foto referensi detail pengerjaan kain pada mesin jahit" },
  studio: { src: "/images/workshop.jpg", alt: "Foto referensi aktivitas menjahit di meja kerja" },
};
