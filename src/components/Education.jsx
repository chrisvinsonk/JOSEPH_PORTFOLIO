import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <p className="eyebrow">EDUCATION</p>
        <h2 className="big-title">Academic foundations.</h2>
        <div className="edu-grid">
          <motion.div className="edu-card" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}}>
            <span className="edu-year">1998 – 2000</span>
            <h3>PGDIM (MBA) – Supply Chain Management</h3>
            <p className="company">Indian Institute of Management Mumbai</p>
          </motion.div>
          <motion.div className="edu-card" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.15,duration:.7}}>
            <span className="edu-year">1993 – 1997</span>
            <h3>B.Tech – Mechanical Engineering</h3>
            <p className="company">National Institute of Technology Calicut</p>
            <p className="meta">Proficiency Award, 1997, for overall academic excellence. President – Blood Donation Committee.</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
