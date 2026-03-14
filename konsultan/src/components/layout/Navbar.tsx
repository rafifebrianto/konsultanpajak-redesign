"use client"

import Link from "next/link"
import Image from "next/image"

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        <Image
          src="/logoo.png"
          alt="Logo Konsultan Pajak"
          width={150}
          height={50}
          priority
        />

        <div className="max-w-7xl mx-auto gap-8 flex items-center justify-between py-4 px-6 relative">
          <Link href="/">Beranda</Link>
          <Link href="/layanan">Layanan</Link>
          <Link href="/tentang">Tentang</Link>
          <Link href="/kontak">Kontak</Link>
        </div>

      </div>
    </nav>
  )
}