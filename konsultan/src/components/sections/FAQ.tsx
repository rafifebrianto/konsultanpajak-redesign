"use client"

import { useState } from "react"

export default function FAQ() {

  const faqs = [
    {
      question: "Apakah ada izin praktik konsultan pajak?",
      answer: "Ya, kami memiliki izin resmi dari Direktorat Jenderal Pajak."
    },
    {
      question: "Apakah layanan hanya untuk perusahaan besar?",
      answer: "Tidak, kami juga membantu UMKM dan startup."
    },
    {
      question: "Berapa biaya jasa konsultan pajak?",
      answer: "Biaya tergantung pada layanan yang dibutuhkan."
    }
  ]

  const [active, setActive] = useState<number | null>(null)

  return (

    <section className="py-24 bg-white">

      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          FAQ
        </h2>

        {faqs.map((faq, index) => (

          <div
            key={index}
            className="border-b py-4 cursor-pointer"
            onClick={() => setActive(active === index ? null : index)}
          >

            <h3 className="font-semibold">
              {faq.question}
            </h3>

            {active === index && (

              <p className="text-gray-600 mt-2">
                {faq.answer}
              </p>

            )}

          </div>

        ))}

      </div>

    </section>
  )
}