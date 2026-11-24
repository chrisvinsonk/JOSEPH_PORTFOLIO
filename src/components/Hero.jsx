import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="container hero-grid">
        <div className="hero-text">
          <motion.p className="eyebrow" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.8}}>
            TECHNICAL PRODUCT LEADER
          </motion.p>
          <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:1}}>
            JOSEPH<br/>JOS
          </motion.h1>
          <motion.p className="headline" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7,duration:1}}>
            Connecting enterprise technology with business outcomes.
          </motion.p>
          <motion.p className="support" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9,duration:1}}>
            21+ years of experience transforming enterprise technology, managing global delivery and connecting complex business operations with scalable digital systems.
          </motion.p>
          <motion.p className="meta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.05,duration:1}}>
            Basel, Switzerland · Technical Product Manager — Johnson & Johnson
          </motion.p>
          <motion.div className="cta-row" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.2,duration:.8}}>
            <a href="#experience" className="btn primary">Explore my journey</a>
            <a href="#contact" className="btn ghost">Get in touch</a>
          </motion.div>
        </div>
        <div className="hero-visual">
          <Suspense fallback={null}><HeroScene /></Suspense>
        </div>
      </div>
      <div className="scroll-hint">SCROLL</div>
    </section>
  )
}
