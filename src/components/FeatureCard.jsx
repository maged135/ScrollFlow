import React from 'react'
import { motion } from 'framer-motion'

export default function FeatureCard({ icon: Icon, title, description, index }) {
  return (
    <motion.div
      className="group relative p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-500 overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        type: "spring",
        damping: 12,
        stiffness: 100
      }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2, type: "spring", stiffness: 300 }
      }}
    >
      <motion.div 
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:via-primary/5 group-hover:to-accent/10 transition-all duration-500"
      />

      <motion.div 
        className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-5 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300"
        whileHover={{ 
          scale: 1.1,
          rotate: 5,
          transition: { type: "spring", stiffness: 400, damping: 10 }
        }}
      >
        <Icon className="w-7 h-7 text-white group-hover:text-blue-400 transition-colors duration-300" />
        
        <motion.div 
          className="absolute inset-0 rounded-xl border-2 border-blue-500/50"
          initial={{ scale: 0.8, opacity: 0 }}
          whileHover={{ 
            scale: 1.2, 
            opacity: 0.6,
            transition: { duration: 0.3, repeat: Infinity, repeatType: "reverse" }
          }}
        />
      </motion.div>

      <div className="relative z-10">
        <motion.h3 
          className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {title}
        </motion.h3>
        
        <motion.p 
          className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          {description}
        </motion.p>

        <motion.div 
          className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500"
        />
      </div>

      <motion.div 
        className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-2xl"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <motion.div 
          className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -skew-x-12"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 2 }}
        />
      </motion.div>
    </motion.div>
  )
}