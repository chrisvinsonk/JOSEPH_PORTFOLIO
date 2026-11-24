import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const experience = [
  { role: 'Technical Product Manager', company: 'Johnson & Johnson', period: 'May 2022 – Present', location: 'Bern, Switzerland', accent: true },
  { role: 'R & D Business Technology Lead', company: 'The Janssen Pharmaceutical Companies of Johnson & Johnson', period: 'Jan 2019 – May 2022', location: 'Greater Bern Area' },
  { role: 'Site Supply Chain Business Technology Lead', company: 'The Janssen Pharmaceutical Companies of Johnson & Johnson', period: 'Apr 2017 – Dec 2018', location: 'Bern, Switzerland' },
  { role: 'Global Service Manager – Corporate IT', company: 'Mettler-Toledo International, Inc', period: 'Sep 2012 – Mar 2017', location: 'Switzerland' },
  { role: 'Global SAP Delivery Manager', company: 'Syngenta Crop Protection', period: 'Sep 2010 – Aug 2012', location: 'Basel, Switzerland' },
  { role: 'Service Delivery Manager & Senior Consultant – SAP', company: 'Novartis Pharma AG', period: 'Dec 2006 – Aug 2010', location: '' },
  { role: 'Consultant – SAP', company: 'Infosys Technologies', period: 'Jul 2003 – Nov 2006', location: '' },
  { role: 'Senior Executive – World Wide Purchasing (WWP)', company: 'General Motors India Limited', period: 'Feb 2000 – Jul 2003', location: '' },
]

const capabilities = [
  { title: 'Product & Business Technology', items: ['Technical Product Management', 'R&D Business Technology', 'Business Analysis', 'Process Redesign'] },
  { title: 'Enterprise Applications', items: ['SAP ERP', 'SAP PP', 'SAP QM', 'SAP MM', 'Application Management', 'SAP Rollouts'] },
  { title: 'Global Service Management', items: ['ITIL', 'SLA/KPI Governance', 'Incident Management', 'Problem Management', 'Change Management', 'Continuous Improvement'] },
  { title: 'Vendor & Outsourcing Management', items: ['Strategic Vendor Management', 'RFP', 'Outsourcing', 'Offshoring', 'Managed Services', 'Service Transition'] },
  { title: 'Supply Chain & Procurement', items: ['Supply Chain Management', 'Global Procurement', 'Logistics Sourcing', 'MRP', 'Category Management'] },
  { title: 'Leadership & Transformation', items: ['Global Team Leadership', 'Stakeholder Engagement', 'Strategic Thinking', 'Negotiation', 'Performance Management'] },
]

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const obj = { n: 0 }
    const num = parseFloat(value.replace(/[^0-9.]/g, ''))
    gsap.to(obj, {
      n: num, duration: 2, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => { el.textContent = (Math.round(obj.n * 10) / 10).toLocaleString() + suffix }
    })
  }, [value, suffix])
  return <span ref={ref}>0</span>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      })
    })
  }, [])

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="brand">JJ</a>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="menu">☰</button>
          <ul className={menu ? 'open' : ''}>
            {['About','Experience','Expertise','Global Delivery','Education','Contact'].map(s => (
              <li key={s}><a href={`#${s.toLowerCase().replace(' ','-')}`} onClick={() => setMenu(false)}>{s}</a></li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="eyebrow">TECHNICAL PRODUCT LEADER</p>
            <h1>JOSEPH JOS</h1>
            <p className="headline">Connecting enterprise technology with business outcomes.</p>
            <p className="support">21+ years of experience across enterprise technology, global service delivery, SAP consulting, supply chain and pharmaceutical business technology.</p>
            <p className="meta">Basel, Switzerland · Technical Product Manager — Johnson & Johnson</p>
            <div className="cta-row">
              <a href="#experience" className="btn primary">View Experience</a>
              <a href="#contact" className="btn ghost">Contact</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="network">
              {Array.from({ length: 18 }).map((_, i) => <span key={i} className="node" style={{ '--i': i }} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="impact">
        <div className="container">
          <h2 className="section-title reveal">Executive Impact</h2>
          <div className="impact-grid">
            <div className="impact-card reveal">
              <div className="impact-num"><Counter value="21" suffix="+" /></div>
              <div className="impact-label">Years of professional experience</div>
            </div>
            <div className="impact-card reveal">
              <div className="impact-num">$<Counter value="11" suffix="M" /></div>
              <div className="impact-label">Annual SAP support spend managed at Novartis</div>
            </div>
            <div className="impact-card reveal">
              <div className="impact-num">$<Counter value="1.07" suffix="M" /></div>
              <div className="impact-label">Combined logistics savings at General Motors (2000–2001)</div>
            </div>
            <div className="impact-card reveal">
              <div className="impact-num"><Counter value="3" /> </div>
              <div className="impact-label">Continents of SAP global support delivery</div>
            </div>
            <div className="impact-card reveal">
              <div className="impact-num"><Counter value="9" /></div>
              <div className="impact-label">Professionals led at Infosys</div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container two-col">
          <div>
            <h2 className="section-title reveal">About</h2>
            <p className="reveal">Joseph Jos is an enterprise technology leader whose career spans engineering, procurement, SAP consulting, global service delivery, business technology leadership and product management. Over 21 years he has connected technical platforms with business operations across automotive, pharmaceutical, life sciences and global supply chains.</p>
            <p className="reveal">His trajectory moves from mechanical engineering and procurement at General Motors India, through SAP consulting and global delivery at Infosys, Novartis and Syngenta, into global service management at Mettler-Toledo, and ultimately into business technology and product leadership at Johnson & Johnson and Janssen.</p>
            <p className="reveal">He understands both the depth of enterprise systems and the realities of global operations — and how to align teams, vendors and platforms with business outcomes.</p>
          </div>
          <div className="about-visual reveal">
            <div className="mol-grid" />
          </div>
        </div>
      </section>

      <section id="experience" className="experience">
        <div className="container">
          <h2 className="section-title reveal">Career Experience</h2>
          <div className="timeline">
            {experience.map((e, i) => (
              <div key={i} className="tl-item reveal">
                <div className="tl-dot" />
                <div className="tl-card">
                  <h3>{e.role}</h3>
                  <p className="company">{e.company}</p>
                  <p className="meta">{e.period}{e.location ? ` · ${e.location}` : ''}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="expertise">
        <div className="container">
          <h2 className="section-title reveal">Enterprise Capabilities</h2>
          <div className="cap-grid">
            {capabilities.map((c, i) => (
              <div key={i} className="cap-card reveal">
                <h3>{c.title}</h3>
                <ul>{c.items.map((it, j) => <li key={j}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="global-delivery" className="global">
        <div className="container">
          <h2 className="section-title reveal">Global Delivery</h2>
          <p className="reveal">Documented SAP support delivery across three continents — Europe, North America and Asia-Pacific — including three SAP instances spanning Europe, North America and Asia (including Australia).</p>
          <div className="globe-wrap reveal">
            <svg viewBox="0 0 600 300" className="globe">
              <ellipse cx="300" cy="150" rx="260" ry="120" fill="none" stroke="#6386A6" strokeWidth="1" />
              <ellipse cx="300" cy="150" rx="130" ry="120" fill="none" stroke="#6386A6" strokeWidth="1" />
              <line x1="40" y1="150" x2="560" y2="150" stroke="#6386A6" strokeWidth="1" />
              <circle cx="300" cy="90" r="6" fill="#4D9C96" />
              <circle cx="180" cy="170" r="6" fill="#4D9C96" />
              <circle cx="440" cy="180" r="6" fill="#4D9C96" />
              <path d="M300 90 Q240 130 180 170" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
              <path d="M300 90 Q370 135 440 180" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            </svg>
            <div className="globe-labels">
              <span>Europe</span><span>North America</span><span>Asia-Pacific</span>
            </div>
          </div>
        </div>
      </section>

      <section className="lifes">
        <div className="container">
          <h2 className="section-title reveal">Pharmaceutical & Life Sciences Technology</h2>
          <p className="reveal">Experience at Johnson & Johnson / Janssen, Novartis and Syngenta — where enterprise technology supports complex research, manufacturing and supply-chain environments.</p>
          <div className="lifes-grid reveal">
            <div className="lifes-card">Johnson & Johnson / Janssen</div>
            <div className="lifes-card">Novartis</div>
            <div className="lifes-card">Syngenta</div>
          </div>
        </div>
      </section>

      <section id="education" className="education">
        <div className="container">
          <h2 className="section-title reveal">Education</h2>
          <div className="edu-grid">
            <div className="edu-card reveal">
              <h3>PGDIM (MBA) – Supply Chain Management</h3>
              <p className="company">Indian Institute of Management Mumbai</p>
              <p className="meta">1998 – 2000</p>
            </div>
            <div className="edu-card reveal">
              <h3>B.Tech – Mechanical Engineering</h3>
              <p className="company">National Institute of Technology Calicut</p>
              <p className="meta">1993 – 1997</p>
              <p className="meta">Proficiency Award, 1997, for overall academic excellence. President – Blood Donation Committee.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title reveal">Let's connect technology with opportunity.</h2>
          <p className="reveal">Basel, Switzerland</p>
          <p className="reveal muted">LinkedIn and email available on request.</p>
        </div>
      </section>

      <footer><p>© {new Date().getFullYear()} Joseph Jos</p></footer>
    </div>
  )
}
