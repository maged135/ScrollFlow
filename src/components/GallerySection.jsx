import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code2, Image, Video, Music } from 'lucide-react'

const galleryItems = [
  { icon: Image, title: 'Image Gallery', color: 'from-amber-500/20 to-rose-500/20', gradient: 'from-amber-500 to-rose-500' },
  { icon: Video, title: 'Video Showcase', color: 'from-emerald-500/20 to-teal-500/20', gradient: 'from-emerald-500 to-teal-500' },
  { icon: Code2, title: 'Code Demo', color: 'from-indigo-500/20 to-purple-500/20', gradient: 'from-indigo-500 to-purple-500' },
  { icon: Music, title: 'Audio Player', color: 'from-fuchsia-500/20 to-pink-500/20', gradient: 'from-fuchsia-500 to-pink-500' },
]

export default function GallerySection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // نفس تأثيرات البارالاكس الموجودة في Hero
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 0.7])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

  return (
    <section 
      ref={containerRef}
      id="gallery" 
      className="relative min-h-screen py-20 px-4 overflow-hidden flex items-center justify-center"
    >
      {/* Parallax Background Image - نفس طريقة Hero */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_1733,h_1300/https://www.newphotodownload.info/wp-content/uploads/2019/04/%D8%AE%D9%84%D9%81%D9%8A%D8%A7%D8%AA-%D8%B3%D8%B7%D8%AD-%D8%A7%D9%84%D9%85%D9%83%D8%AA%D8%A8-%D9%88%D9%84%D8%A7%D8%A8-%D8%AA%D9%88%D8%A8-26-1.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          y: backgroundY,
          scale: scale
        }}
      />
      
      {/* Dynamic overlay - نفس طريقة Hero */}
      <motion.div 
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
      
      {/* Content with parallax - نفس طريقة Hero */}
      <motion.div 
        className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full"
        style={{ y: contentY }}
      >
        {/* Header section */}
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

        {/* Gallery Grid */}
        <motion.div 
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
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
                  transition: { 
                    duration: 0.6,
                    type: "spring",
                    damping: 12,
                    stiffness: 100
                  }
                }
              }}
            >
              <motion.div 
                className={`relative h-80 rounded-xl overflow-hidden bg-gradient-to-br ${item.color} border border-white/20 hover:border-white/50 transition-all duration-300 group cursor-pointer backdrop-blur-sm`}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div 
                      className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 transition-all duration-300"
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: 360,
                        transition: { duration: 0.5, type: "spring", stiffness: 200 }
                      }}
                    >
                      <item.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <motion.p 
                      className="text-white font-medium text-xl"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                    >
                      {item.title}
                    </motion.p>
                    <motion.p 
                      className="text-white/60 text-sm mt-2"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      Hover to interact
                    </motion.p>
                  </div>
                </div>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}