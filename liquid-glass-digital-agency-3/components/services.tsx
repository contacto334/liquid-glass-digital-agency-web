"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { motion } from "framer-motion"
import { CalendarCheck, Film, Send, Plane } from 'lucide-react'

const services = [
  {
    icon: <CalendarCheck className="w-8 h-8 text-blue-400" />,
    title: "Previsibilidad total",
    description:
      "Cero sorpresas el día del evento. Vestimenta acorde al lugar, tiempos de entrega pactados por escrito y una presencia discreta que nunca invade la ceremonia ni la fiesta.",
  },
  {
    icon: <Film className="w-8 h-8 text-purple-400" />,
    title: "Nivel que acompaña",
    description:
      "El evento se ve como se cobra. Estética cinematográfica con una firma visual reconocible que está a la altura de los eventos y los clientes con los que trabajás.",
  },
  {
    icon: <Send className="w-8 h-8 text-indigo-400" />,
    title: "Entrega cumplida",
    description:
      "El material llega cuando prometemos. Entrega vía online o pendrive físico con tiempos claros, y un adelanto listo para redes a las 48 hs del evento.",
  },
  {
    icon: <Plane className="w-8 h-8 text-pink-400" />,
    title: "Flota de drones propia",
    description:
      "Sumamos tomas aéreas y Dron FPV con equipo propio, para darle a cada evento una escala y un movimiento que nadie más ofrece.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 text-balance"
          >
            Cuando recomendás un proveedor, ponés tu nombre en juego. Nosotros lo cuidamos.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "100px" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col group">
                <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:bg-white/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
