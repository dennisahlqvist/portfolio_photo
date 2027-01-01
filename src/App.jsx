import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import Panoramas from './components/Panoramas.jsx'
import PanoramaOverlay from './components/PanoramaOverlay.jsx'
import Maps from './components/Maps.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { canViewPanorama, panoramas } from './data/panoramas.js'

const viewablePanoramas = panoramas.filter(canViewPanorama)

export default function App() {
  const [panoramaIndex, setPanoramaIndex] = useState(null)

  function openPanorama(index) {
    setPanoramaIndex(index)
  }

  function closePanorama() {
    setPanoramaIndex(null)
  }

  function showPrevPanorama() {
    setPanoramaIndex((current) => (current === 0 ? viewablePanoramas.length - 1 : current - 1))
  }

  function showNextPanorama() {
    setPanoramaIndex((current) => (current === viewablePanoramas.length - 1 ? 0 : current + 1))
  }

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Gallery onOpenPanorama={openPanorama} />
        <Panoramas onOpen={openPanorama} />
        <Maps />
        <About />
        <Contact />
      </main>
      <Footer />
      {panoramaIndex !== null ? (
        <PanoramaOverlay
          panoramas={viewablePanoramas}
          index={panoramaIndex}
          onClose={closePanorama}
          onPrev={showPrevPanorama}
          onNext={showNextPanorama}
        />
      ) : null}
    </>
  )
}
