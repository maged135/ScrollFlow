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
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 0.6, 0.6, 0.3])

  return (
    <section 
      ref={sectionRef}
      id="features" 
      className="relative py-20 px-4 overflow-hidden bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80')] bg-cover bg-fixed bg-center"
    >
      <div className="absolute inset-0 bg-black/60" />
      
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY, opacity }}
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="relative max-w-6xl mx-auto z-10">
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
          viewport={{ once: true, margin: "-50px" }}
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
      </div>
    </section>
  )
}