'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FactoryVideo({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const userPaused = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) userPaused.current = true

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => setPlaying(false))
        } else if (!entry.isIntersecting) {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      userPaused.current = false
      video.play().catch(() => setPlaying(false))
    } else {
      userPaused.current = true
      video.pause()
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  return (
    <div className={cn('relative overflow-hidden bg-foreground', className)}>
      <video
        ref={videoRef}
        className="size-full object-cover"
        src="/videos/scalvini-factory.mp4"
        poster="/images/factory/frame-building.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Film of Scalvini craftsmen selecting timber, building frames and upholstering sofas in the Scalvini workshop"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4">
        <VideoButton onClick={togglePlay} label={playing ? 'Pause factory film' : 'Play factory film'}>
          {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </VideoButton>
        <VideoButton onClick={toggleMute} label={muted ? 'Unmute factory film' : 'Mute factory film'}>
          {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
        </VideoButton>
      </div>
    </div>
  )
}

function VideoButton({ onClick, label, children }: { onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full border border-background/40 bg-foreground/50 text-background backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
    >
      {children}
    </button>
  )
}
