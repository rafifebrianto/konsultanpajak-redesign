import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

import Hero from "@/components/sections/Hero"
import Problems from "@/components/sections/Problem"
import Services from "@/components/sections/Service"
import Process from "@/components/sections/Proces"
import FAQ from "@/components/sections/FAQ"

export default function Home() {

  return (

    <main>

      <Navbar />

      <Hero />     

      <Problems />

      <Services />

      <Process />

      <FAQ />

      <Footer />

    </main>

  )
}