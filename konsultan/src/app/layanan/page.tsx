import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

import { FaCalculator, FaFileInvoice, FaMoneyCheckAlt, FaBalanceScale } from "react-icons/fa"

export default function LayananPage() {

  const services = [
    {
      icon: <FaCalculator />,
      title: "Jasa Perpajakan",
      desc: "Perencanaan pajak, pelaporan pajak, dan konsultasi perpajakan untuk perusahaan dan UMKM."
    },
    {
      icon: <FaFileInvoice />,
      title: "Jasa Akuntansi",
      desc: "Pencatatan transaksi keuangan dan pembuatan laporan keuangan profesional."
    },
    {
      icon: <FaMoneyCheckAlt />,
      title: "Payroll",
      desc: "Mengelola sistem penggajian karyawan dengan akurat dan sesuai regulasi."
    },
    {
      icon: <FaBalanceScale />,
      title: "Kuasa Hukum Pajak",
      desc: "Pendampingan hukum dalam penyelesaian sengketa perpajakan."
    }
  ]

  return (

    <main>

      <Navbar />

      {/* HERO */}

      <section className="bg-green-50 py-24">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-4xl font-bold">
            Layanan Konsultan Pajak Profesional
          </h1>

          <p className="mt-4 text-gray-600">
            Kami menyediakan berbagai layanan perpajakan dan akuntansi
            untuk membantu bisnis Anda berkembang.
          </p>

        </div>

      </section>


      {/* SERVICES */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            {services.map((service, index) => (

              <div
                key={index}
                className="flex gap-6 p-8 border rounded-xl hover:shadow-lg transition"
              >

                <div className="text-3xl text-green-700">
                  {service.icon}
                </div>

                <div>

                  <h3 className="text-xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    {service.desc}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* KEUNGGULAN */}

      <section className="py-24 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-12">
            Mengapa Memilih Kami
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="p-6">
              <h3 className="font-semibold mb-2">
                Konsultan Berpengalaman
              </h3>

              <p className="text-gray-600">
                Tim kami memiliki pengalaman dalam menangani berbagai kasus perpajakan.
              </p>
            </div>

            <div className="p-6">
              <h3 className="font-semibold mb-2">
                Transparan
              </h3>

              <p className="text-gray-600">
                Semua layanan dilakukan secara transparan dan profesional.
              </p>
            </div>

            <div className="p-6">
              <h3 className="font-semibold mb-2">
                Dukungan Penuh
              </h3>

              <p className="text-gray-600">
                Kami mendampingi klien dari awal hingga selesai.
              </p>
            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>

  )
}