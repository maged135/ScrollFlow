import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code2, Image, Video, Music } from 'lucide-react'

const galleryItems = [
  { icon: Image, title: 'Image Gallery', color: 'from-blue-500/20 to-cyan-500/20' },
  { icon: Video, title: 'Video Showcase', color: 'from-purple-500/20 to-pink-500/20' },
  { icon: Code2, title: 'Code Demo', color: 'from-green-500/20 to-emerald-500/20' },
  { icon: Music, title: 'Audio Player', color: 'from-orange-500/20 to-red-500/20' },
]

export default function GallerySection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1])

  return (
    <section 
      ref={sectionRef}
      id="gallery" 
      className="relative py-20 px-4 overflow-hidden bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-fixed bg-center"
    >
      <div className="absolute inset-0 bg-black/70" />
      
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY, scale }}
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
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
            Showcase
          </motion.h2>
          <motion.p 
            className="text-lg text-gray-200 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore beautiful examples of scroll animations in action.
          </motion.p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  transition: { duration: 0.6 }
                }
              }}
            >
              <motion.div 
                className={`relative h-80 rounded-xl overflow-hidden bg-gradient-to-br ${item.color} border border-white/20 hover:border-white/50 transition-all duration-300 group cursor-pointer`}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div 
                      className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-all duration-300"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <item.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <motion.p 
                      className="text-white font-medium text-xl"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      {item.title}
                    </motion.p>
                    <motion.p 
                      className="text-white/60 text-sm mt-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      Hover to interact
                    </motion.p>
                  </div>
                </div>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}