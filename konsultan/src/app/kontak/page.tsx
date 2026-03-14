"use client"

import { useState } from "react"

import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"

export default function KontakPage() {

  const [form, setForm] = useState({
    nama: "",
    email: "",
    phone: "",
    pesan: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    console.log(form)

    alert("Pesan berhasil dikirim!")
  }

  return (

    <main>

      <Navbar />

      {/* HERO */}

      <section className="bg-green-50 py-24">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-4xl font-bold">
            Hubungi Kami
          </h1>

          <p className="mt-4 text-gray-600">
            Konsultasikan kebutuhan perpajakan dan akuntansi bisnis Anda.
          </p>

        </div>

      </section>

      {/* FORM + INFO */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {/* FORM */}

          <div>

            <h2 className="text-2xl font-bold mb-6">
              Form Konsultasi
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <input
                type="text"
                name="nama"
                placeholder="Nama"
                value={form.nama}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Nomor Telepon"
                value={form.phone}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                name="pesan"
                placeholder="Pesan"
                value={form.pesan}
                onChange={handleChange}
                rows={5}
                className="w-full border p-3 rounded-lg"
              />

              <button
                type="submit"
                className="bg-green-700 text-white px-6 py-3 rounded-lg"
              >
                Kirim Pesan
              </button>

            </form>

          </div>


          {/* INFO KONTAK */}

          <div>

            <h2 className="text-2xl font-bold mb-6">
              Informasi Kontak
            </h2>

            <div className="space-y-6">

              <div className="flex gap-4 items-start">

                <FaPhone className="text-green-700 text-xl"/>

                <div>
                  <h4 className="font-semibold">
                    Telepon
                  </h4>
                  <p className="text-gray-600">
                    +62 812 3456 7890
                  </p>
                </div>

              </div>


              <div className="flex gap-4 items-start">

                <FaEnvelope className="text-green-700 text-xl"/>

                <div>
                  <h4 className="font-semibold">
                    Email
                  </h4>
                  <p className="text-gray-600">
                    info@konsultanpajak.com
                  </p>
                </div>

              </div>


              <div className="flex gap-4 items-start">

                <FaMapMarkerAlt className="text-green-700 text-xl"/>

                <div>
                  <h4 className="font-semibold">
                    Alamat
                  </h4>
                  <p className="text-gray-600">
                    Surabaya, Jawa Timur, Indonesia
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* GOOGLE MAPS */}

      <section className="pb-24">

        <div className="max-w-7xl mx-auto px-6">

          <iframe
            src="https://www.google.com/maps?q=Surabaya&output=embed"
            className="w-full h-[400px] rounded-xl"
          />

        </div>

      </section>

      <Footer />

    </main>
  )
}