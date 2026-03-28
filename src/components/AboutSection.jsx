import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Layers, Sparkles, Rocket, Heart } from 'lucide-react'

const benefits = [
  { icon: Sparkles, text: '60fps performance', color: 'text-yellow-400' },
  { icon: Rocket, text: 'Zero dependencies', color: 'text-red-400' },
  { icon: Heart, text: 'Mobile optimized', color: 'text-pink-400' },
]

export default function AboutSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 5, 0])

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative py-20 px-4 overflow-hidden bg-[url('https://www.newphotodownload.info/wp-content/uploads/2019/04/%D8%AE%D9%84%D9%81%D9%8A%D8%A7%D8%AA-%D8%B3%D8%B7%D8%AD-%D8%A7%D9%84%D9%85%D9%83%D8%AA%D8%A8-%D9%88%D9%84%D8%A7%D8%A8-%D8%AA%D9%88%D8%A8-2-1.jpeg')] bg-cover bg-fixed bg-center"
    >
      <div className="absolute inset-0 bg-black/65" />
      
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <motion.div 
          className="grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.h2 
              className="text-4xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              About ScrollFlow
            </motion.h2>
            <motion.p 
              className="text-gray-200 leading-relaxed mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              ScrollFlow is a modern animation library designed to make creating scroll-triggered effects effortless. Built with performance in mind, it enables developers and designers to craft engaging user experiences without compromising on speed.
            </motion.p>
            <motion.p 
              className="text-gray-200 leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Whether you're building a landing page, portfolio, or complex web application, ScrollFlow provides the tools you need to captivate your audience with smooth, polished animations.
            </motion.p>
            <ul className="space-y-3">
              {benefits.map((benefit, i) => (
                <motion.li 
                  key={benefit.text} 
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + (i * 0.1) }}
                >
                  <motion.div 
                    className={`w-2 h-2 rounded-full ${benefit.color} bg-current`}
                    whileHover={{ scale: 1.5 }}
                  />
                  <span className="text-gray-200">{benefit.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            className="relative h-96 rounded-xl overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ rotateY }}
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/20 rounded-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  className="text-center"
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      duration: 8,
                      repeat: Infinity,
                      repeatType: "loop"
                    }}
                  >
                    <Layers className="w-28 h-28 text-white/60 mx-auto mb-4" />
                  </motion.div>
                  <motion.p 
                    className="text-white/80 text-sm font-medium"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Animation Preview
                  </motion.p>
                  <p className="text-white/40 text-xs mt-2">Live Demo</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}