import { motion } from 'framer-motion'
import { career } from '../data/career'

export default function Career() {
  return (
    <section id="experience" className="section career">
      <div className="container">
        <p className="eyebrow">CAREER JOURNEY</p>
        <h2 className="big-title">A career built across industries and continents.</h2>
        <div className="career-list">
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
      </div>
    </section>
  )
}
