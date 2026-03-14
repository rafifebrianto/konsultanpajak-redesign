import { FaComments, FaCreditCard, FaCheckCircle } from "react-icons/fa"

export default function Process() {

  const steps = [
    {
      icon: <FaComments />,
      title: "Konsultasi",
      desc: "Kami memahami kebutuhan bisnis Anda dan menganalisis masalah perpajakan."
    },
    {
      icon: <FaCreditCard />,
      title: "Pembayaran",
      desc: "Setelah layanan dipilih, sistem pembayaran kami aman dan transparan."
    },
    {
      icon: <FaCheckCircle />,
      title: "Eksekusi",
      desc: "Tim profesional kami akan mengeksekusi layanan sesuai standar."
    }
  ]

  return (
    <section className="py-24 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-3xl font-bold">
            3 Langkah Mudah
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          {steps.map((step, index) => (

            <div
              key={index}
              className="text-center bg-white p-8 rounded-xl shadow-sm"
            >

              <div className="text-4xl text-green-700 mb-4 flex justify-center">
                {step.icon}
              </div>

              <h3 className="font-semibold text-lg mb-2">
                {step.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}