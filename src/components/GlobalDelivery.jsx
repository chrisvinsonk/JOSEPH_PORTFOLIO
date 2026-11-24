import { motion } from 'framer-motion'

export default function GlobalDelivery() {
  return (
    <section id="global-delivery" className="section global deep">
      <div className="container">
        <p className="eyebrow">GLOBAL DELIVERY</p>
        <h2 className="big-title">Three continents. One connected delivery model.</h2>
        <p className="global-sub">Documented SAP support delivery across Europe, North America and Asia-Pacific, including three SAP instances spanning Europe, North America and Asia (including Australia).</p>
        <motion.div className="globe-wrap" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:1}}>
          <svg viewBox="0 0 800 360" className="worldmap">
            <ellipse cx="400" cy="180" rx="360" ry="150" fill="none" stroke="rgba(168,181,164,0.4)" strokeWidth="1" />
            <ellipse cx="400" cy="180" rx="180" ry="150" fill="none" stroke="rgba(168,181,164,0.4)" strokeWidth="1" />
            <line x1="40" y1="180" x2="760" y2="180" stroke="rgba(168,181,164,0.4)" strokeWidth="1" />
            {/* Europe */}
            <circle cx="420" cy="120" r="8" fill="#B08B52" />
            <text x="420" y="105" textAnchor="middle" fontSize="14" fill="#F3F0E8" fontFamily="DM Sans">Europe</text>
            {/* North America */}
            <circle cx="200" cy="130" r="8" fill="#536B4F" />
            <text x="200" y="115" textAnchor="middle" fontSize="14" fill="#F3F0E8" fontFamily="DM Sans">North America</text>
            {/* Asia-Pacific */}
            <circle cx="620" cy="160" r="8" fill="#B08B52" />
            <text x="620" y="145" textAnchor="middle" fontSize="14" fill="#F3F0E8" fontFamily="DM Sans">Asia-Pacific</text>
            <path d="M420 120 Q310 90 200 130" fill="none" stroke="#B08B52" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M420 120 Q520 100 620 160" fill="none" stroke="#536B4F" strokeWidth="2" strokeDasharray="6 6" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
