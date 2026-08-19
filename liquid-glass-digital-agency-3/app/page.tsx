import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Lines } from "@/components/lines"
import { Work } from "@/components/work"
import { Footer } from "@/components/footer"
import { WhatsAppIcon, WhatsAppFloat, WHATSAPP_URL } from "@/components/whatsapp"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <Services />
      <Lines />
      <Work />
      
      {/* Call to Action Section */}
      <section id="contact" className="py-32 relative">
        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="text-sm font-medium text-white/50 mb-6 block uppercase tracking-wider">
            Hablemos
          </span>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight text-balance">
            ¿Coordinamos una charla <br />
            <span className="text-gradient">para tu próximo evento?</span>
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto text-pretty">
            Un solo proveedor de confianza para lo social y lo corporativo, con el mismo nivel de producción en cada evento.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
          >
            <WhatsAppIcon className="w-6 h-6" />
            Coordinar una charla
          </a>
        </div>
        
        {/* Background Gradient for CTA */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-blue-900/20 to-transparent pointer-events-none" />
      </section>
      
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
