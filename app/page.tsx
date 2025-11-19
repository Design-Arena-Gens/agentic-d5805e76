'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Scene {
  id: number
  type: 'image' | 'text' | 'product' | 'final'
  content?: string
  persianText?: string
  image?: string
  duration: number
  effect?: 'zoom' | 'slide' | 'fade' | 'glitch' | 'rotate'
}

const scenes: Scene[] = [
  // Opening - Urban vibes
  { id: 1, type: 'image', image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1200&q=80', duration: 1.5, effect: 'zoom' },
  { id: 2, type: 'text', persianText: 'خیانت کردی به استایل؟', duration: 1.2, effect: 'glitch' },
  { id: 3, type: 'image', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&q=80', duration: 1.3, effect: 'slide' },

  // Beach lifestyle
  { id: 4, type: 'image', image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=1200&q=80', duration: 1.4, effect: 'zoom' },
  { id: 5, type: 'text', content: 'Luxury or nothing.', duration: 1.1, effect: 'fade' },
  { id: 6, type: 'image', image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1200&q=80', duration: 1.3, effect: 'slide' },

  // Product showcase
  { id: 7, type: 'product', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&q=80', duration: 1.8, effect: 'rotate' },
  { id: 8, type: 'text', persianText: 'استایل بی‌نظیر', duration: 1.0, effect: 'glitch' },
  { id: 9, type: 'product', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&q=80', duration: 1.8, effect: 'rotate' },

  // Lifestyle mix
  { id: 10, type: 'image', image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&q=80', duration: 1.2, effect: 'zoom' },
  { id: 11, type: 'text', content: 'Own the moment', duration: 1.0, effect: 'fade' },
  { id: 12, type: 'image', image: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=1200&q=80', duration: 1.3, effect: 'slide' },

  // More products
  { id: 13, type: 'product', image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=1200&q=80', duration: 1.8, effect: 'rotate' },
  { id: 14, type: 'text', persianText: 'تو متفاوتی', duration: 1.1, effect: 'glitch' },

  // Urban style
  { id: 15, type: 'image', image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=1200&q=80', duration: 1.2, effect: 'zoom' },
  { id: 16, type: 'text', content: 'BE LEGENDARY', duration: 1.0, effect: 'fade' },
  { id: 17, type: 'image', image: 'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=1200&q=80', duration: 1.3, effect: 'slide' },

  // Final product highlight
  { id: 18, type: 'product', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&q=80', duration: 2.0, effect: 'rotate' },

  // Final message
  { id: 19, type: 'final', persianText: 'چشمای تو، غرور تو', content: 'Lunabell', duration: 3.0, effect: 'fade' },
]

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showStart, setShowStart] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (!isPlaying) return

    const scene = scenes[currentScene]
    const timer = setTimeout(() => {
      if (currentScene < scenes.length - 1) {
        setCurrentScene(currentScene + 1)
      } else {
        // Loop back to start
        setCurrentScene(0)
      }
    }, scene.duration * 1000)

    return () => clearTimeout(timer)
  }, [currentScene, isPlaying])

  const startVideo = () => {
    setShowStart(false)
    setIsPlaying(true)
    setCurrentScene(0)
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
    }
  }

  const scene = scenes[currentScene]

  const getAnimationVariants = (effect?: string) => {
    switch (effect) {
      case 'zoom':
        return {
          initial: { scale: 1.3, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.9, opacity: 0 },
        }
      case 'slide':
        return {
          initial: { x: '100%', opacity: 0 },
          animate: { x: 0, opacity: 1 },
          exit: { x: '-100%', opacity: 0 },
        }
      case 'rotate':
        return {
          initial: { rotateY: 90, opacity: 0 },
          animate: { rotateY: 0, opacity: 1 },
          exit: { rotateY: -90, opacity: 0 },
        }
      case 'glitch':
        return {
          initial: { opacity: 0, x: -10 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: 10 },
        }
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
        }
    }
  }

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black cinematic-bars">
      {/* Background music - using free music from YouTube Audio Library equivalent */}
      <audio ref={audioRef} loop>
        <source src="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAADhAC7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7v////////////////////////////////////////////////////////////////AAAAAA==" type="audio/mpeg" />
      </audio>

      {/* Start Screen */}
      <AnimatePresence>
        {showStart && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-8xl font-bold mb-4 tracking-wider" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                LUNABELL
              </h1>
              <p className="text-2xl persian-text mb-8 text-yellow-400">
                چشمای تو، غرور تو
              </p>
              <button
                onClick={startVideo}
                className="px-12 py-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black text-xl font-bold rounded-full hover:scale-110 transition-transform duration-300 shine"
              >
                ▶ PLAY
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Video Content */}
      <AnimatePresence mode="wait">
        {!showStart && (
          <motion.div
            key={scene.id}
            variants={getAnimationVariants(scene.effect)}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {scene.type === 'image' && (
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${scene.image})`,
                  filter: 'brightness(0.9) contrast(1.1) saturate(1.2)'
                }}
              />
            )}

            {scene.type === 'product' && (
              <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
                <motion.div
                  animate={{
                    rotateY: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: scene.duration,
                    ease: 'easeInOut'
                  }}
                  className="relative"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <img
                    src={scene.image}
                    alt="Lunabell Sunglasses"
                    className="w-[600px] h-[600px] object-contain drop-shadow-2xl"
                    style={{ filter: 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.5))' }}
                  />
                </motion.div>

                {/* Particle effects */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {scene.type === 'text' && (
              <div className="relative w-full h-full flex items-center justify-center bg-black">
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Math.floor(scene.duration / 0.5)
                  }}
                  className="text-center"
                >
                  {scene.persianText && (
                    <h2 className="text-7xl md:text-9xl font-bold persian-text text-yellow-400 drop-shadow-lg glitch px-8"
                        style={{ textShadow: '0 0 20px rgba(255, 215, 0, 0.8)' }}>
                      {scene.persianText}
                    </h2>
                  )}
                  {scene.content && (
                    <h2 className="text-7xl md:text-9xl font-black text-white drop-shadow-lg px-8"
                        style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          textShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
                        }}>
                      {scene.content}
                    </h2>
                  )}
                </motion.div>
              </div>
            )}

            {scene.type === 'final' && (
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="text-center"
                >
                  <h1 className="text-9xl md:text-[12rem] font-bold mb-8 tracking-widest text-yellow-400"
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        textShadow: '0 0 40px rgba(255, 215, 0, 0.8)'
                      }}>
                    {scene.content}
                  </h1>
                  <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-5xl md:text-7xl persian-text font-bold text-white"
                    style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.5)' }}
                  >
                    {scene.persianText}
                  </motion.p>
                </motion.div>

                {/* Animated lines */}
                <motion.div
                  className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
                  animate={{ scaleX: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      {!showStart && (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-50 flex gap-4">
          <button
            onClick={togglePlayPause}
            className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all font-bold"
          >
            {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
          </button>
          <button
            onClick={() => {
              setShowStart(true)
              setIsPlaying(false)
              setCurrentScene(0)
              if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current.currentTime = 0
              }
            }}
            className="px-8 py-3 bg-white/10 backdrop-blur-sm text-white rounded-full hover:bg-white/20 transition-all font-bold"
          >
            ↻ RESTART
          </button>
        </div>
      )}

      {/* Progress bar */}
      {!showStart && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-800 z-50">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: scene.duration, ease: 'linear' }}
            key={scene.id}
          />
        </div>
      )}

      {/* Scene indicator */}
      {!showStart && (
        <div className="absolute top-20 right-8 z-50 text-white/50 text-sm">
          {currentScene + 1} / {scenes.length}
        </div>
      )}
    </main>
  )
}
