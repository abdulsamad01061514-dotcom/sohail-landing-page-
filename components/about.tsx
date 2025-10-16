"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/indian-pan-shop-owner-smiling-with-warm-lighting.jpg"
                alt="Sohail Pan Shop Owner"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`space-y-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Our Story</h2>
              <div className="h-1 w-16 bg-secondary rounded-full" />
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Sohail Pan Shop has been serving happiness wrapped in every leaf for over two decades. What started as a
              small family venture has grown into Hyderabad's most beloved pan destination.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              We believe in using only the freshest betel leaves, premium areca nuts, and authentic spice blends passed
              down through generations. Every pan is crafted with love and precision.
            </p>

            {/* Quote */}
            <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-lg mt-8">
              <p className="text-xl font-semibold text-primary italic">"Serving happiness wrapped in every leaf."</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-secondary">20+</p>
                <p className="text-sm text-foreground/60">Years</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-secondary">1000+</p>
                <p className="text-sm text-foreground/60">Daily Customers</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-secondary">6</p>
                <p className="text-sm text-foreground/60">Pan Varieties</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
