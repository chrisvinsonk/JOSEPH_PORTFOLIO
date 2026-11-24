import { useEffect, useState } from 'react'
export default function Footer() {
  const [year, setYear] = useState(2026)
  useEffect(() => { setYear(new Date().getFullYear()) }, [])
  return (
    <footer>
      <div className="container">
        <p>© {year} Joseph Jos</p>
      </div>
    </footer>
  )
}
