"use client"

import { Instagram, MessageCircle, Star } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2">Sohail Pan Shop</h3>
            <p className="text-primary-foreground/80">Serving happiness wrapped in every leaf since 2005.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Our Pans
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-lg transition-all duration-300 hover:scale-110 animate-glow"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-lg transition-all duration-300 hover:scale-110 animate-glow"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-lg transition-all duration-300 hover:scale-110 animate-glow"
              >
                <Star size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-primary-foreground/20 mb-8" />

        {/* Copyright */}
        <div className="text-center text-primary-foreground/80">
          <p>© 2025 Sohail Pan Shop | Designed by Abdul Samad</p>
          <p className="text-sm mt-2">Crafted with ❤️ for pan lovers everywhere</p>
        </div>
      </div>
    </footer>
  )
}
