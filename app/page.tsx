"use client"

import { useState, useEffect } from "react"
import Hero from "@/components/hero"
import About from "@/components/about"
import SpecialPans from "@/components/special-pans"
import Reviews from "@/components/reviews"
import Gallery from "@/components/gallery"
import Location from "@/components/location"
import Footer from "@/components/footer"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <SpecialPans />
      <Reviews />
      <Gallery />
      <Location />
      <Footer />
    </main>
  )
}
