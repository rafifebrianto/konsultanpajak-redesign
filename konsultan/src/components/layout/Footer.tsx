import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-gray-200 mt-20">

      <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h3 className="text-xl font-bold text-green-700">
            Solusi Pajak
          </h3>

          <p className="text-gray-600 mt-3">
            Konsultan pajak profesional membantu bisnis
            mengelola kewajiban perpajakan dengan aman.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Menu</h4>

          <ul className="space-y-2 text-gray-600">
            <li>Beranda</li>
            <li>Layanan</li>
            <li>Tentang</li>
            <li>Kontak</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Social Media</h4>

          <div className="flex gap-4 text-xl text-green-700">
            <FaInstagram />
            <FaLinkedin />
            <FaWhatsapp />
          </div>
        </div>

      </div>

      <div className="text-center py-6 text-gray-500 text-sm">
        © 2026 Solusi Pajak
      </div>

    </footer>
  )
}