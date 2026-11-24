import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { career } from '../data/career'

gsap.registerPlugin(ScrollTrigger)

export default function Career() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const scrollWidth = track.scrollWidth - window.innerWidth
      const tween = gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      return () => { tween.kill(); ScrollTrigger.getAll().forEach(t => t.kill()) }
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="experience" className="section career" ref={sectionRef}>
      <div className="career-head container">
        <p className="eyebrow">CAREER JOURNEY</p>
        <h2 className="big-title">A career built across industries and continents.</h2>
      </div>
      <div className="career-track" ref={trackRef}>
        {career.map((c, i) => (
          <motion.article key={i} className="career-card" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05,duration:.6}}>
            <div className="career-index">0{i+1}</div>
            <h3>{c.company}</h3>
            <p className="role">{c.role}</p>
            <p className="meta">{c.dates}{c.location ? ` · ${c.location}` : ''}</p>
            <ul>{c.points.map((p,j)=><li key={j}>{p}</li>)}</ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
