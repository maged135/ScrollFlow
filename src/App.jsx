import React from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import FeaturesSection from './components/FeaturesSection'
import GallerySection from './components/GallerySection'
import AboutSection from './components/AboutSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <main className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <FeaturesSection />
      <GallerySection />
      <AboutSection />
      <Contact />
      <Footer />
    </main>
  )
}

export default App