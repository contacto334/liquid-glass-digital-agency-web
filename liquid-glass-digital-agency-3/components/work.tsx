"use client"

import { GlassCard } from "@/components/ui/glass-card"
import { motion } from "framer-motion"
import { useState } from "react"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"

const videoIds = ["908352354", "1175562674", "1147496079", "1074716633", "908720080", "1093764317"]

function VideoPlayer({ videoId, active }: { videoId: string; active: boolean }) {
  const [playing, setPlaying] = useState(false)

  // Si deja de estar activo, cortamos la reproducción
  if (!active && playing) {
    setPlaying(false)
  }

  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-2xl bg-black">
      {playing && active ? (
        <iframe
          src={`https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Video Lookstudio"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group/play absolute inset-0 h-full w-full cursor-pointer"
          aria-label="Reproducir video"
        >
          <img
            src={`https://vumbnail.com/${videoId}_large.jpg`}
            alt="Miniatura del video"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/play:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20 transition-colors duration-500 group-hover/play:from-black/40" />
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-500 group-hover/play:scale-110 group-hover/play:bg-white/20">
            <Play className="h-8 w-8 translate-x-0.5 fill-white text-white" />
          </span>
        </button>
      )}
    </div>
  )
}

export function Work() {
  const [current, setCurrent] = useState(0)
  const total = videoIds.length

  const goTo = (index: number) => setCurrent((index + total) % total)
  const prev = () => goTo(current - 1)
  const next = () => goTo(current + 1)

  return (
    <section id="work" className="py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 text-balance"
          >
            Cómo se ve un evento cubierto por Lookstudio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/60"
          >
            Una selección de nuestros trabajos sociales y corporativos.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="p-4 md:p-6">
            <div className="relative">
              {/* Reproductor */}
              <VideoPlayer key={videoIds[current]} videoId={videoIds[current]} active />

              {/* Flechas de navegación */}
              <button
                type="button"
                onClick={prev}
                aria-label="Video anterior"
                className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/60 md:left-5"
              >
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Video siguiente"
                className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/60 md:right-5"
              >
                <ChevronRight className="h-6 w-6 text-white" />
              </button>
            </div>

            {/* Indicadores */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {videoIds.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Ir al video ${index + 1}`}
                  aria-current={index === current}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
