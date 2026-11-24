import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { useRef as useR } from 'react'

export default function Counter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  useEffect(() => {
    if (!inView) return
    const el = ref.current
    const num = parseFloat(String(value).replace(/[^0-9.]/g, ''))
    let start = 0
    const dur = 1800
    const t0 = performance.now()
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      const cur = num * eased
      el.textContent = prefix + (Number.isInteger(num) ? Math.round(cur) : cur.toFixed(2)) + suffix
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value, suffix, prefix])
  return <span ref={ref}>{prefix}0{suffix}</span>
}
