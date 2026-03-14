import { FaFileInvoiceDollar, FaClock, FaBalanceScale, FaChartLine } from "react-icons/fa"

export default function Problems() {

  const problems = [
    {
      icon: <FaFileInvoiceDollar />,
      title: "Kesalahan Perhitungan Pajak",
      desc: "Kesalahan dalam menghitung pajak dapat menyebabkan denda dan masalah hukum."
    },
    {
      icon: <FaClock />,
      title: "Telat Lapor Pajak",
      desc: "Banyak bisnis mengalami keterlambatan dalam pelaporan pajak tahunan."
    },
    {
      icon: <FaBalanceScale />,
      title: "Perubahan Regulasi",
      desc: "Peraturan perpajakan sering berubah dan sulit diikuti oleh pelaku usaha."
    },
    {
      icon: <FaChartLine />,
      title: "Pembukuan Tidak Rapi",
      desc: "Pembukuan yang tidak rapi membuat laporan pajak menjadi tidak akurat."
    }
  ]

  return (
    <section className="py-24 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">
            Masalah Pajak yang Sering Dialami Bisnis
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {problems.map((item, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition"
            >

              <div className="text-3xl text-green-700 mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold text-lg mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}