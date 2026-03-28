import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FeatureCard from './FeatureCard'
import { Zap, Layers, Smartphone, Gauge, Eye, Code2 } from 'lucide-react'

const features = [
  { icon: Zap, title: 'Lightning Fast', description: 'Optimized animations that run smoothly at 60fps with minimal performance impact.' },
  { icon: Layers, title: 'Layered Parallax', description: 'Create depth through parallax effects with multiple layers moving at different speeds.' },
  { icon: Smartphone, title: 'Fully Responsive', description: 'Beautiful animations that work seamlessly across all device sizes and screen orientations.' },
  { icon: Gauge, title: 'Easy to Control', description: 'Intuitive API for controlling animation timing, easing, and triggering conditions.' },
  { icon: Eye, title: 'Visual Appeal', description: 'Enhance user engagement with captivating scroll-triggered visual effects and transitions.' },
  { icon: Code2, title: 'Developer Friendly', description: 'Clean, well-documented code with TypeScript support and reusable components.' },
]

export default function FeaturesSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 0.7])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section 
      ref={containerRef}
      id="features" 
      className="relative min-h-screen py-20 px-4 overflow-hidden flex items-center justify-center"
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('https://i0.wp.com/www.newphotodownload.info/wp-content/uploads/2019/04/%D8%AE%D9%84%D9%81%D9%8A%D8%A7%D8%AA-%D8%B3%D8%B7%D8%AD-%D8%A7%D9%84%D9%85%D9%83%D8%AA%D8%A8-%D9%88%D9%84%D8%A7%D8%A8-%D8%AA%D9%88%D8%A8-1-1.jpeg?ssl=1')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          y: backgroundY,
          scale: scale
        }}
      />
      
      {/* Dynamic overlay */}
      <motion.div 
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
      
      {/* Decorative animated blobs */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </motion.div>
      
      {/* Content with parallax */}
      <motion.div 
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full"
        style={{ y: contentY }}
      >
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Powerful Features
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Everything you need to create stunning scroll-animated experiences with ease.
          </motion.p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
              }
            }
          }}
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}