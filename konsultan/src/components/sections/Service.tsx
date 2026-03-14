import { FaFileInvoice, FaCalculator, FaMoneyCheckAlt, FaBalanceScale } from "react-icons/fa"

export default function Services() {

  const services = [
    {
      icon: <FaCalculator />,
      title: "Jasa Perpajakan",
      desc: "Membantu perencanaan dan pelaporan pajak perusahaan sesuai regulasi."
    },
    {
      icon: <FaFileInvoice />,
      title: "Jasa Akuntansi",
      desc: "Layanan pencatatan transaksi dan penyusunan laporan keuangan."
    },
    {
      icon: <FaMoneyCheckAlt />,
      title: "Payroll",
      desc: "Mengelola penggajian karyawan secara otomatis dan akurat."
    },
    {
      icon: <FaFileInvoice />,
      title: "SPT Tahunan",
      desc: "Membantu proses pelaporan SPT tahunan individu dan perusahaan."
    },
    {
      icon: <FaCalculator />,
      title: "Pendampingan SP2DK",
      desc: "Pendampingan profesional saat menerima SP2DK dari DJP."
    },
    {
      icon: <FaBalanceScale />,
      title: "Kuasa Hukum Pajak",
      desc: "Pendampingan hukum dalam penyelesaian sengketa pajak."
    }
  ]

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-3xl font-bold">
            Layanan Konsultan Pajak
          </h2>

          <p className="text-gray-600 mt-4">
            Kami menyediakan berbagai layanan perpajakan
            untuk membantu bisnis Anda berkembang.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="border rounded-xl p-8 hover:shadow-lg transition hover:-translate-y-1"
            >

              <div className="text-3xl text-green-700 mb-4">
                {service.icon}
              </div>

              <h3 className="text-lg font-semibold mb-2">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}