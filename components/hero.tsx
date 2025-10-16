"use client"

import { MapPin } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-primary/10 to-background">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/pan.jpg)",
          opacity: 0.3,
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 text-6xl animate-float opacity-20">🍃</div>
      <div className="absolute bottom-32 left-10 text-5xl animate-sparkle opacity-20">✨</div>
      <div className="absolute top-1/3 right-1/4 text-4xl animate-float opacity-15" style={{ animationDelay: "1s" }}>
        🍃
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 animate-slide-up">
          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary drop-shadow-lg">Sohail Pan Shop</h1>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-1 w-12 bg-secondary rounded-full" />
            <div className="h-2 w-2 bg-accent rounded-full" />
            <div className="h-1 w-12 bg-secondary rounded-full" />
          </div>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl text-foreground/80 font-medium">
            Fresh. Flavorful. Always the Best Pan in Town.
          </p>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-foreground/60 max-w-2xl mx-auto">
            Experience authentic Indian pan culture with our traditional recipes and premium ingredients
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:scale-105 animate-glow">
              Visit Us
            </button>
            <a
              href="https://maps.app.goo.gl/FJGqY8gBQhCJrF1c8"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2"
            >
              <MapPin size={20} />
              Get Directions
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
