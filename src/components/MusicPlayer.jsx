import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react'
import wedding from '../config/wedding'

/**
 * Plays background music after user interaction.
 * Exposes play()/pause() via ref so playback can start synchronously inside a click/tap gesture.
 */
const MusicPlayer = forwardRef(function MusicPlayer(
  { playing, enabled, onPlayingChange },
  ref,
) {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio(wedding.music.src)
    audio.loop = true
    audio.volume = 0.45
    audio.preload = 'auto'
    audioRef.current = audio

    const onError = () => {
      console.info(
        `[MusicPlayer] Could not load audio file at ${wedding.music.src}.`,
      )
      onPlayingChange?.(false)
    }
    audio.addEventListener('error', onError)

    return () => {
      audio.removeEventListener('error', onError)
      audio.pause()
      audioRef.current = null
    }
  }, [onPlayingChange])

  useImperativeHandle(ref, () => ({
    play() {
      const audio = audioRef.current
      if (!audio) return
      const playPromise = audio.play()
      if (playPromise?.catch) {
        playPromise.catch(() => {
          onPlayingChange?.(false)
        })
      }
    },
    pause() {
      audioRef.current?.pause()
    },
  }))

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !enabled) return

    if (playing) {
      if (!audio.paused) return
      const playPromise = audio.play()
      if (playPromise?.catch) {
        playPromise.catch(() => {
          onPlayingChange?.(false)
        })
      }
    } else {
      audio.pause()
    }
  }, [playing, enabled, onPlayingChange])

  return null
})

export default MusicPlayer
