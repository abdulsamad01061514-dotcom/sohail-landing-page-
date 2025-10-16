"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "Rajesh Kumar",
    text: "Best pan in Hyderabad! The freshness and quality are unmatched. I visit every day!",
    rating: 5,
    avatar: "👨‍💼",
  },
  {
    name: "Priya Sharma",
    text: "The Meetha Pan is absolutely divine. My family loves it. Highly recommended!",
    rating: 5,
    avatar: "👩‍🦰",
  },
  {
    name: "Ahmed Hassan",
    text: "Authentic taste, friendly service, and perfect location. A true gem in the city!",
    rating: 5,
    avatar: "👨‍🦱",
  },
  {
    name: "Anjali Patel",
    text: "The Fire Pan has the perfect balance of spice. Worth every penny!",
    rating: 5,
    avatar: "👩‍🦱",
  },
]

export default function Reviews() {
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
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Customer Love</h2>
          <p className="text-lg text-foreground/60">What our happy customers say about us</p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl p-8 shadow-lg border border-border transition-all duration-500 transform hover:shadow-xl hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={20} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-foreground/80 mb-6 leading-relaxed italic">"{review.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="text-3xl">{review.avatar}</div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-foreground/60">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
