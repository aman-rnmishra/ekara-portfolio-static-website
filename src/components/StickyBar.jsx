import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WHATSAPP_HREF } from '../content'

export default function StickyBar() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const form = document.getElementById('book')
    if (!form || typeof IntersectionObserver === 'undefined') {
      setHidden(false)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.2 }
    )
    io.observe(form)
    return () => io.disconnect()
  }, [pathname])

  return (
    <div className={`sticky-bar${hidden ? ' is-hidden' : ''}`}>
      <a className="btn btn--outline" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
        WhatsApp us
      </a>
      <Link className="btn btn--primary" to="/contact#book">
        Book a live view
      </Link>
    </div>
  )
}
