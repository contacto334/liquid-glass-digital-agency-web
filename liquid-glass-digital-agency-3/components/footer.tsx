import Link from "next/link"
import Image from "next/image"
import { Instagram, MapPin } from 'lucide-react'

function VimeoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.37-8.29 6.37-1.409 0-2.578-1.294-3.553-3.881L5.322 11.4C4.603 8.816 3.834 7.522 3.01 7.522c-.179 0-.806.378-1.881 1.132L0 7.197c1.185-1.044 2.351-2.084 3.501-3.128C5.08 2.701 6.266 1.984 7.055 1.91c1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.507.539 2.45 1.131 3.674 1.776 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.612-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.868 3.434-5.757 6.762-5.637 2.465.06 3.626 1.664 3.483 4.797z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="relative pt-32 pb-12 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <Link href="/" className="inline-block mb-6" aria-label="Lookstudio Buenos Aires - Inicio">
              <Image
                src="/lookstudio-logo.png"
                alt="Lookstudio Buenos Aires"
                width={328}
                height={82}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-white/50 leading-relaxed">
              Producción audiovisual cinematográfica para eventos sociales y corporativos.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Secciones</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link href="#services" className="hover:text-white transition-colors">Por qué recomendarnos</Link></li>
              <li><Link href="#lineas" className="hover:text-white transition-colors">Servicios</Link></li>
              <li><Link href="#work" className="hover:text-white transition-colors">Trabajos</Link></li>
              <li><Link href="#contact" className="hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Redes</h4>
            <div className="flex items-center gap-4">
              <Link
                href="https://instagram.com/lookstudioba"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Lookstudio"
                className="p-3 rounded-full bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://vimeo.com/lookstudioba"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vimeo de Lookstudio"
                className="p-3 rounded-full bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <VimeoIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Hablemos</h4>
            <p className="text-white/60 mb-4">¿Tenés un evento en mente?</p>
            <a 
              href="mailto:contacto@lookstudio.com.ar" 
              className="text-xl font-medium hover:text-blue-400 transition-colors"
            >
              contacto@lookstudio.com.ar
            </a>
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-start gap-3 mb-6">
            <MapPin className="w-5 h-5 text-blue-400 mt-1 shrink-0" />
            <div>
              <h4 className="font-semibold mb-1">Dónde estamos</h4>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rodr%C3%ADguez+Pe%C3%B1a+1020%2C+C1020+CABA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
              >
                Rodríguez Peña 1020, C1020 CABA, Buenos Aires
              </a>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5">
            <iframe
              title="Ubicación de Lookstudio en el mapa"
              src="https://maps.google.com/maps?q=Rodr%C3%ADguez%20Pe%C3%B1a%201020%2C%20C1020%20CABA&z=16&output=embed"
              width="100%"
              height="360"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full grayscale-[40%] contrast-[1.1] [color-scheme:light]"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
            />
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-sm text-white/40">
          <p>&copy; 2025 Lookstudio. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-white transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
