
import { motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useContactForm } from './useContactForm'

function Navbar() {
  const { openContactForm } = useContactForm()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  function handleContactClick() {
    setIsMenuOpen(false)
    openContactForm()
  }

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 24)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Our Products', href: '/products' },
    { name: 'Services', href: '/services' },
    { name: 'Founders Program', href: '/founders-program' },
  ]

  return (
    <motion.header
      className={`navbar${isScrolled ? ' is-scrolled' : ''}${isMenuOpen ? ' menu-open' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <Link to="/" className="nav-logo">
        <img
          src="/images/edsols-logo.png"
          alt="EDSOLS Innovations Private Limited"
        />
      </Link>

      <nav aria-label="Main navigation">
        <ul id="mobile-navigation" className="nav-links">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.href}
                end={link.href === '/'}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
          <li className="mobile-nav-item">
            <a
              href="https://edu.edsols.in/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
            >
              EDU Website
            </a>
          </li>
          <li className="mobile-nav-item">
            <button type="button" onClick={handleContactClick}>
              Let's Talk <ArrowUpRight size={17} />
            </button>
          </li>
        </ul>
      </nav>

      <a
        className="nav-edu-link"
        href="https://edu.edsols.in/"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setIsMenuOpen(false)}
      >
        EDU Website
      </a>

      <button
        type="button"
        className="nav-cta"
        onClick={handleContactClick}
      >
        Let's Talk <ArrowUpRight size={15} />
      </button>
      <button
        type="button"
        className="nav-mobile-toggle"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </motion.header>
  )
}

export default Navbar
