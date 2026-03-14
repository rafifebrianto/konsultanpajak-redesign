import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="bg-green-50 py-24">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">

        <div>

          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Konsultan Pajak Profesional
            untuk Bisnis Anda
          </h1>

          <p className="mt-6 text-gray-600">
            Membantu UMKM dan perusahaan mengelola pajak
            secara aman, transparan, dan sesuai regulasi.
          </p>

          <div className="mt-8 flex gap-4">

            <Link
              href="/kontak"
              className="bg-green-700 text-white px-5 py-2 rounded-lg"
            >
              Konsultasi
            </Link>

            <Link
              href="/layanan"
              className="border px-6 py-3 rounded-lg"
            >
              Lihat Layanan
            </Link>

          </div>

        </div>

        <div>
          <Image
            src="/hero.jpeg"
            width={500}
            height={500}
            alt="hero"
          />
        </div>

      </div>

    </section>
  )
}