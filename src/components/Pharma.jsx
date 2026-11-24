import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
const PharmaScene = lazy(() => import('./PharmaScene'))

export default function Pharma() {
  return (
    <section className="section pharma cream">
      <div className="container two-col">
        <motion.div initial={{opacity:0,scale:.95}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:1}} className="pharma-visual">
          <Suspense fallback={null}><PharmaScene /></Suspense>
        </motion.div>
        <div>
          <p className="eyebrow">LIFE SCIENCES TECHNOLOGY</p>
          <h2 className="big-title">Enterprise technology inside complex research environments.</h2>
          <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.2}}>
            Experience at Johnson & Johnson / Janssen, Novartis and Syngenta — where enterprise technology supports pharmaceutical R&D, manufacturing, supply chain and business operations.
          </motion.p>
          <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.3}}>
            The focus is on the systems, data and delivery models that enable research-intensive organisations to operate at global scale.
          </motion.p>
          <div className="pharma-list">
            <span>Johnson & Johnson / Janssen</span>
            <span>Novartis</span>
            <span>Syngenta</span>
          </div>
        </div>
      </div>
    </section>
  )
}
