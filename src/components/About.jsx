import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section about deep">
      <div className="container two-col">
        <div>
          <motion.p className="eyebrow" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}}>ABOUT</motion.p>
          <motion.h2 className="big-title" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.9}}>
            From engineering and procurement to global product leadership.
          </motion.h2>
          <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.2}}>
            Joseph Jos is an enterprise technology leader whose career spans mechanical engineering, procurement, SAP consulting, global service delivery, business technology leadership and product management. Over 21 years he has connected technical platforms with business operations across automotive, pharmaceutical, life sciences and global supply chains.
          </motion.p>
          <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.3}}>
            His trajectory moves from General Motors India, through SAP consulting and global delivery at Infosys, Novartis and Syngenta, into global service management at Mettler-Toledo, and into business technology and product leadership at Johnson & Johnson and Janssen.
          </motion.p>
          <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.4}}>
            He understands both the depth of enterprise systems and the realities of global operations — and how to align teams, vendors and platforms with business outcomes.
          </motion.p>
        </div>
        <motion.div className="about-visual portrait-wrap" initial={{opacity:0,scale:.95}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:1}}>
          <img src="/joseph.png" alt="Joseph Jos" className="portrait" />
        </motion.div>
      </div>
    </section>
  )
}
