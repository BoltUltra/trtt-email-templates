import { Facebook, Instagram, MessageCircle, Mail, X, Music } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <div style={{ backgroundColor: "#f5f5f5" }}>
      <footer 
        className="pt-8 pb-6 text-white"
        style={{ 
          backgroundColor: "#001F3F", 
          width: "100%", 
          maxWidth: "600px",
          margin: "0 auto"
        }}
      >
        <div className="px-4">
        {/* Social Media Icons */}
        <div className="flex justify-center space-x-4 mb-8">
          <Link
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-white/10 transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-white/10 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-white/10 transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-white/10 transition-colors"
            aria-label="X"
          >
            <X className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-white/10 transition-colors"
            aria-label="TikTok"
          >
            <Music className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-white hover:bg-white/10 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </Link>
        </div>

        {/* Links */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-center space-x-2 text-sm">
            <Link href="#" className="hover:underline">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="#" className="hover:underline">
              Terms of Use
            </Link>
          </div>
        </div>

        <div className="border-t border-white/30 mb-6 mx-auto w-5/6"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm">TravelRTT © 2025 All rights reserved</p>
        </div>
      </div>
    </footer>
    </div>
  );
}