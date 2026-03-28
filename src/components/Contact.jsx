import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiPhone, FiSend, FiMapPin, FiClock, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'
import emailjs from '@emailjs/browser'

// تهيئة EmailJS
emailjs.init("SswaChaQ7XOzYb7kA")

export default function Contact() {
  const sectionRef = useRef(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.4, 0.6, 0.6, 0.4])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [formState, setFormState] = useState({
    status: "idle",
    message: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setFormState({
        status: "error",
        message: "Please fill out all required fields",
      })
      return
    }

    setFormState({
      status: "loading",
      message: "Sending your message...",
    })

    try {
      const result = await emailjs.send(
        "service_xcu1gd5",
        "template_omhrttz",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || "No Subject",
          message: formData.message,
          to_email: "maged.mostafa.hussin2025@gmail.com",
        },
        "SswaChaQ7XOzYb7kA"
      )

      if (result.status === 200) {
        setFormState({
          status: "success",
          message: "Your message has been sent successfully! I will get back to you soon.",
        })
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
        
        setTimeout(() => {
          setFormState({
            status: "idle",
            message: "",
          })
        }, 5000)
      }
    } catch (error) {
      console.error("EmailJS Error:", error)
      setFormState({
        status: "error",
        message: "There was an error sending your message. Please try again later.",
      })
      
      setTimeout(() => {
        setFormState({
          status: "idle",
          message: "",
        })
      }, 5000)
    }
  }

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="relative py-20 px-4 overflow-hidden bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')] bg-cover bg-fixed bg-center"
    >
      <div className="absolute inset-0 bg-black/70" />
      
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY, opacity }}
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl" />
      </motion.div>
      
      <div className="relative max-w-6xl mx-auto z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? Feel free to reach out to me using the form below or through my contact information.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                <motion.div 
                  className="flex items-start group cursor-pointer"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                    <FiPhone className="w-5 h-5 text-white" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Phone</h4>
                    <p className="text-gray-300 hover:text-white transition-colors">
                      <a href="tel:+201067118139">+20 106 711 8139</a>
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start group cursor-pointer"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                    <FiMail className="w-5 h-5 text-white" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Email</h4>
                    <p className="text-gray-300 hover:text-white transition-colors">
                      <a href="mailto:maged.mostafa.hussin2025@gmail.com">
                        maged.mostafa.hussin2025@gmail.com
                      </a>
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start group"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                    <FiMapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Location</h4>
                    <p className="text-gray-300">Egypt</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="flex items-start group"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.3 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-all">
                    <FiClock className="w-5 h-5 text-white" />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">Working Hours</h4>
                    <p className="text-gray-300">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">Connect With Us</h3>
              <p className="text-gray-300 mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: FiGithub, href: "https://github.com", label: "GitHub" },
                  { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.5 + (index * 0.1) }}
                  >
                    <social.icon className="w-5 h-5 text-white" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-2">
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                  placeholder="Your email address"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-200 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                  placeholder="Subject of your message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-200 mb-2">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all resize-none"
                  placeholder="Your message"
                  required
                />
              </div>

              {formState.status !== "idle" && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-lg text-sm ${
                    formState.status === "error"
                      ? "bg-red-500/20 text-red-200 border border-red-500/30"
                      : formState.status === "success"
                      ? "bg-green-500/20 text-green-200 border border-green-500/30"
                      : "bg-blue-500/20 text-blue-200 border border-blue-500/30"
                  }`}
                >
                  {formState.message}
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={formState.status === "loading"}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {formState.status === "loading" ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <FiSend className="mr-2" />
                    Send Message
                  </span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}