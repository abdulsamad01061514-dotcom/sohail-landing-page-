"use client"

import { MapPin, Phone, Clock, MessageCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function Location() {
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
          <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-4">Visit Us</h2>
          <p className="text-lg text-foreground/60">Find us in the heart of Hyderabad</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div
            className={`rounded-2xl overflow-hidden shadow-xl transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5028329147!2d78.4744!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91b5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>

          {/* Contact Info */}
          <div
            className={`space-y-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                  <MapPin className="text-primary" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Address</h3>
                <p className="text-foreground/70">
                  Sohail Pan Shop
                  <br />
                  Hyderabad, Telangana
                  <br />
                  India
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-secondary/10">
                  <Phone className="text-secondary" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Phone</h3>
                <p className="text-foreground/70">+91 98765 43210</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                  <Clock className="text-accent" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Business Hours</h3>
                <p className="text-foreground/70">
                  10:00 AM – 11:00 PM
                  <br />
                  Open 7 Days a Week
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-4">
              <button className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105">
                <MessageCircle size={24} />
                Chat on WhatsApp
              </button>
            </div>

            {/* Get Directions */}
            <button className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-primary text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:scale-105">
              <MapPin size={24} />
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
