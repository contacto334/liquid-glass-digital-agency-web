"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { motion } from "framer-motion"
import { Heart, Building2, Check } from "lucide-react"

const lines = [
  {
    label: "Social",
    icon: <Heart className="w-6 h-6 text-pink-400" />,
    title: "Cuando la emoción es el centro",
    description:
      "Quinces, bodas y celebraciones donde cada momento cuenta. Cobertura cinematográfica que la familia va a querer mirar durante años.",
    items: ["Quinces", "Bodas", "Cumpleaños"],
  },
  {
    label: "Corporativo",
    icon: <Building2 className="w-6 h-6 text-blue-400" />,
    title: "Cuando la marca está en juego",
    description:
      "Lanzamientos, conferencias, convenciones y fiestas de empresa. Registro profesional, listo para que la marca lo use en sus canales.",
    items: ["Lanzamientos", "Conferencias", "Convenciones", "Fiestas de empresa"],
  },
]

export function Lines() {
  return (
    <section id="lineas" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-white/50 mb-4 block uppercase tracking-wider"
          >
            Dos líneas, un mismo estándar
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-balance"
          >
            Cubrimos toda tu agenda: lo social y lo corporativo.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lines.map((line, index) => (
            <motion.div
              key={line.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-white/5">{line.icon}</div>
                  <span className="text-sm font-medium text-white/50 uppercase tracking-wider">
                    {line.label}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4">{line.title}</h3>
                <p className="text-white/60 leading-relaxed mb-8">{line.description}</p>
                <ul className="mt-auto flex flex-wrap gap-3">
                  {line.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm"
                    >
                      <Check className="w-4 h-4 text-white/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
