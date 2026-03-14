import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

import Image from "next/image"

export default function TentangPage() {

  const team = [
    {
      name: "Budi Santoso",
      role: "Senior Tax Consultant",
      image: "/team/team1.jpeg"
    },
    {
      name: "Siti Rahma",
      role: "Accounting Specialist",
      image: "/team/team2.jpeg"
    },
    {
      name: "Andi Wijaya",
      role: "Tax Advisor",
      image: "/team/team3.jpeg"
    }
  ]

  return (

    <main>

      <Navbar />

      {/* HERO */}

      <section className="bg-green-50 py-24">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-4xl font-bold">
            Tentang Kami
          </h1>

          <p className="mt-4 text-gray-600">
            Kami adalah konsultan pajak profesional yang membantu
            perusahaan dan UMKM mengelola kewajiban perpajakan secara aman.
          </p>

        </div>

      </section>


      {/* PROFIL PERUSAHAAN */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>

            <h2 className="text-3xl font-bold mb-4">
              Profil Perusahaan
            </h2>

            <p className="text-gray-600 mb-4">
              Kami adalah perusahaan konsultan pajak yang berpengalaman
              dalam membantu berbagai jenis bisnis dalam pengelolaan
              perpajakan dan akuntansi.
            </p>

            <p className="text-gray-600">
              Dengan tim profesional yang berpengalaman, kami memberikan
              solusi terbaik untuk memastikan bisnis Anda tetap patuh
              terhadap regulasi perpajakan yang berlaku.
            </p>

          </div>

          <div>

            <Image
              src="/about.jpeg"
              alt="tentang"
              width={500}
              height={400}
              className="rounded-xl"
            />

          </div>

        </div>

      </section>


      {/* VISI MISI */}

      <section className="py-24 bg-gray-50">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">
              Visi & Misi
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-white p-8 rounded-xl shadow-sm">

              <h3 className="text-xl font-semibold mb-3">
                Visi
              </h3>

              <p className="text-gray-600">
                Menjadi konsultan pajak terpercaya yang membantu
                bisnis berkembang secara berkelanjutan.
              </p>

            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">

              <h3 className="text-xl font-semibold mb-3">
                Misi
              </h3>

              <ul className="text-gray-600 list-disc ml-4 space-y-2">
                <li>Memberikan layanan perpajakan profesional</li>
                <li>Membantu bisnis mematuhi regulasi pajak</li>
                <li>Menyediakan solusi akuntansi yang efisien</li>
              </ul>

            </div>

          </div>

        </div>

      </section>


      {/* TIM */}

      <section className="py-24 bg-white">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">
              Tim Konsultan Kami
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">

            {team.map((member, index) => (

              <div
                key={index}
                className="text-center"
              >

                <Image
                  src={member.image}
                  alt={member.name}
                  width={250}
                  height={250}
                  className="rounded-xl mx-auto"
                />

                <h3 className="mt-4 font-semibold">
                  {member.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  {member.role}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      <Footer />

    </main>

  )
}