import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Clapperboard, Clock, VolumeX } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { fadeUp } from '../utils/motion'
import { VIDEOS, VIDEOS_INTRO } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

function VideoCard({ video, delay, reduced, onPlay, register }) {
  return (
    <motion.figure {...fadeUp(reduced, delay)} className="card-surface w-full max-w-[22rem] p-3">
      {/* 9:16, a proporção original dos vídeos; os controlos são os do navegador */}
      <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-deep-border/70 bg-black">
        <video
          ref={register}
          className="h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          poster={video.poster}
          onPlay={onPlay}
          aria-label={`${video.type}: ${video.title}`}
        >
          <source src={video.src} type="video/mp4" />
          O teu navegador não reproduz vídeo.{' '}
          <a href={video.src} className="text-flow underline">
            Descarregar o vídeo
          </a>
          .
        </video>
      </div>

      <figcaption className="px-2 pb-2 pt-4">
        <div className="flex items-center justify-between gap-3 text-xs text-mist-faint">
          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-signal">
            <Clapperboard size={12} aria-hidden="true" />
            {video.type}
          </span>
          <span className="inline-flex items-center gap-3 font-mono">
            {!video.hasAudio && (
              <span className="inline-flex items-center gap-1 font-body">
                <VolumeX size={12} aria-hidden="true" />
                Sem som
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Clock size={12} aria-hidden="true" />
              <span className="sr-only">Duração</span>
              {video.duration}
            </span>
          </span>
        </div>
        <h3 className="mt-2 font-display text-base font-semibold text-mist">{video.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-mist-muted">{video.description}</p>
      </figcaption>
    </motion.figure>
  )
}

export default function Videos() {
  const reduced = useReducedMotion()
  const players = useRef(new Map())

  // Só um vídeo a tocar de cada vez
  const pauseOthers = (id) => {
    players.current.forEach((el, key) => {
      if (key !== id && el && !el.paused) el.pause()
    })
  }

  return (
    <section
      id="videos"
      className="section-padding border-t border-deep-border/50"
      aria-labelledby="videos-heading"
    >
      <div className="section-container">
        <SectionHeading
          id="videos-heading"
          label={VIDEOS_INTRO.label}
          title={VIDEOS_INTRO.title}
          description={VIDEOS_INTRO.description}
        />

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:flex-wrap sm:items-start sm:justify-center lg:gap-10">
          {VIDEOS.map((video, i) => (
            <VideoCard
              key={video.id}
              video={video}
              delay={i * 0.1}
              reduced={reduced}
              onPlay={() => pauseOthers(video.id)}
              register={(el) => {
                if (el) players.current.set(video.id, el)
                else players.current.delete(video.id)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
