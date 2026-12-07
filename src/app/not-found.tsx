import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main id="main" className="container not-found"><span className="eyebrow">404 / HALAMAN TIDAK DITEMUKAN</span><h1>Sepertinya, benangnya<br />belum sampai di sini.</h1><p>Halaman yang Anda cari tidak tersedia. Mari kembali ke beranda.</p><Link href="/" className="button"><ArrowLeft size={17} />Kembali ke beranda</Link></main>;
}
