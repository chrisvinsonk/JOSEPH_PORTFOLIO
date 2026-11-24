import { motion } from 'framer-motion'
import Counter from './Counter'

const stats = [
  { value: '21', suffix: '+', label: 'YEARS', sub: 'International enterprise technology experience' },
  { value: '11', suffix: 'M', prefix: '$', label: 'ANNUAL SAP SUPPORT', sub: 'Managed at Novartis' },
  { value: '1.07', suffix: 'M', prefix: '$', label: 'LOGISTICS SAVINGS', sub: 'Combined, General Motors 2000–2001' },
  { value: '3', suffix: '', label: 'CONTINENTS', sub: 'Global SAP delivery coverage' },
  { value: '9', suffix: '', label: 'PROFESSIONALS', sub: 'Team led at Infosys' },
]

export default function Impact() {
  return (
    <section className="section impact cream">
      <div className="container">
        <motion.p className="eyebrow" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}>EXECUTIVE IMPACT</motion.p>
        <motion.h2 className="big-title" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.9}}>
          Numbers that define two decades of delivery.
        </motion.h2>
        <div className="impact-grid">
          {stats.map((s, i) => (
            <motion.div key={i} className="impact-card" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1,duration:.7}}>
              <div className="impact-num">
                <Counter value={s.value} suffix={s.suffix} prefix={s.prefix || ''} />
              </div>
              <div className="impact-label">{s.label}</div>
              <div className="impact-sub">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
