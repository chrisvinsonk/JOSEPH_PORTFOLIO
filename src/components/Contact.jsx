import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <motion.h2 className="huge" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1}}>
          Technology connects everything.<br/>Leadership makes it matter.
        </motion.h2>
        <motion.p initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:.3}}>
          Basel, Switzerland
        </motion.p>
        <motion.p className="muted" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:.4}}>
          LinkedIn and email available on request.
        </motion.p>
      </div>
    </section>
  )
}
