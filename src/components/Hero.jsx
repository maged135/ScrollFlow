import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 0.7])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/29296624/pexels-photo-29296624.jpeg?cs=srgb&dl=pexels-raulling-29296624.jpg&fm=jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          y: backgroundY,
          scale: useTransform(scrollYProgress, [0, 1], [1, 1.1])
        }}
      />
      
      {/* Dynamic overlay */}
      <motion.div 
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
      
      <motion.div 
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10"
        style={{ y: contentY }}
      >
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Smooth Scroll
          <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
            Animations
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Create stunning scroll-triggered animations and parallax effects with smooth, performant interactions that elevate your web experience.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center "
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all hover:scale-105 shadow-lg">
            Start Exploring
          </button>
          <button className="px-8 py-4 rounded-lg border-2 border-white text-white font-semibold hover:bg-white/10 transition-all backdrop-blur-sm">
            Learn More
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}