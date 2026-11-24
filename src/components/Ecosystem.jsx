import { useState } from 'react'
import { motion } from 'framer-motion'

const domains = [
  { id: 'product', label: 'Product Management', x: 50, y: 20, desc: 'Technical Product Management, R&D Business Technology, Business Analysis.' },
  { id: 'sap', label: 'SAP & Enterprise Apps', x: 80, y: 35, desc: 'SAP PP, SAP QM, SAP MM, SAP Rollouts, Application Management.' },
  { id: 'itsm', label: 'Global IT Service Mgmt', x: 85, y: 65, desc: 'ITIL, SLA/KPI Governance, Incident, Change, Problem Management.' },
  { id: 'vendor', label: 'Vendor & Outsourcing', x: 60, y: 85, desc: 'Accenture, IBM, Infosys, SAP vendor management, RFP, offshoring.' },
  { id: 'supply', label: 'Supply Chain & Procurement', x: 30, y: 80, desc: 'Supply Chain Management, Logistics Sourcing, Global Procurement, MRP.' },
  { id: 'leadership', label: 'Leadership', x: 15, y: 50, desc: 'Stakeholder Management, Global Teams, Negotiation, Strategic Thinking.' },
  { id: 'business', label: 'Business Technology', x: 20, y: 25, desc: 'R&D Business Technology, Process Redesign, Business Analysis.' },
  { id: 'delivery', label: 'Global Delivery', x: 50, y: 50, desc: 'Global SAP support across Europe, North America, Asia-Pacific.' },
]

const edges = [
  ['product','delivery'],['sap','delivery'],['itsm','delivery'],['vendor','delivery'],
  ['supply','delivery'],['leadership','delivery'],['business','delivery'],
  ['product','business'],['sap','supply'],['itsm','vendor'],['leadership','product'],
  ['supply','vendor'],
]

export default function Ecosystem() {
  const [active, setActive] = useState('delivery')
  const activeNode = domains.find(d => d.id === active)
  const connected = new Set(edges.filter(e => e.includes(active)).flat())
  return (
    <section id="expertise" className="section ecosystem">
      <div className="container">
        <p className="eyebrow">ENTERPRISE ECOSYSTEM</p>
        <h2 className="big-title">An interconnected enterprise architecture.</h2>
        <div className="eco-grid">
          <div className="eco-map">
            <svg viewBox="0 0 100 100" className="eco-svg">
              {edges.map((e, i) => {
                const a = domains.find(d => d.id === e[0])
                const b = domains.find(d => d.id === e[1])
                const hl = e.includes(active)
                return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke={hl ? '#438EFF' : 'rgba(99,134,166,0.25)'} strokeWidth={hl ? 0.6 : 0.3} />
              })}
              {domains.map(d => {
                const hl = d.id === active || connected.has(d.id)
                return (
                  <g key={d.id} onClick={() => setActive(d.id)} style={{cursor:'pointer'}}>
                    <circle cx={d.x} cy={d.y} r={hl ? 2.6 : 1.8}
                      fill={d.id === active ? '#438EFF' : (hl ? '#4D9C96' : '#183A5A')}
                      stroke="#F3F6F8" strokeWidth="0.3" />
                    <text x={d.x} y={d.y - 3.2} textAnchor="middle" fontSize="2.4" fill="#F3F6F8" fontFamily="Manrope">{d.label}</text>
                  </g>
                )
              })}
            </svg>
          </div>
          <div className="eco-panel">
            <motion.div key={active} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.4}}>
              <h3>{activeNode.label}</h3>
              <p>{activeNode.desc}</p>
              <p className="eco-hint">Select a domain to explore its connections.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
