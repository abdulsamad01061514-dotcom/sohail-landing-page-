"use client"

import { useEffect, useRef, useState } from "react"

const pans = [
  {
    name: "Fire Pan",
    description: "Bold and spicy with a kick of heat",
    color: "from-red-500 to-orange-500",
    icon: "🔥",
  },
  {
    name: "Meetha Pan",
    description: "Sweet and aromatic with jaggery",
    color: "from-amber-400 to-yellow-400",
    icon: "🍯",
  },
  {
    name: "Chocolate Pan",
    description: "Rich chocolate with betel leaf essence",
    color: "from-amber-700 to-amber-600",
    icon: "🍫",
  },
  {
    name: "Fruit Pan",
    description: "Fresh fruity flavors with natural essence",
    color: "from-pink-400 to-rose-400",
    icon: "🍓",
  },
  {
    name: "Ice Pan",
    description: "Cool and refreshing with mint",
    color: "from-cyan-400 to-blue-400",
    icon: "❄️",
  },
  {
    name: "Royal Pan",
    description: "Premium blend with silver foil",
    color: "from-yellow-400 to-yellow-600",
    icon: "👑",
  },
]

export default function SpecialPans() {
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
    <section ref={ref} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Our Special Pans</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Discover our unique varieties, each crafted with premium ingredients and traditional recipes
          </p>
        </div>

        {/* Pan Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pans.map((pan, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              {/* Card Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${pan.color} opacity-90 group-hover:opacity-100 transition-opacity`}
              />

              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300" />

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col justify-between text-white">
                <div>
                  <div className="text-5xl mb-4">{pan.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{pan.name}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{pan.description}</p>
                </div>

                {/* Hover CTA */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg font-semibold transition-all duration-300 backdrop-blur-sm">
                    Try Now
                  </button>
                </div>
              </div>

              {/* Border glow */}
              <div className="absolute inset-0 border-2 border-white/20 group-hover:border-white/40 rounded-xl transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
