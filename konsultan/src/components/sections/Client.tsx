import Image from "next/image"

export default function Clients() {

  const clients = [
    "/clients/clients1.jpeg",
    "/clients/clients2.jpeg",
    "/clients/clients3.jpeg",
    "/clients/clients4.jpeg",
    "/clients/clients5.jpeg"
  ]

  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-xl text-gray-500 mb-8">
          Dipercaya oleh berbagai perusahaan
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 items-center">

          {clients.map((logo, index) => (
            <div key={index} className="flex justify-center opacity-70 hover:opacity-100 transition">
              <Image
                src={logo}
                alt="client"
                width={120}
                height={60}
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}