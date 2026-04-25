import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaTimes, FaHardHat } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/team', label: 'Team' },
    { path: '/contact', label: 'Contact' },
  ]

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <FaHardHat style={styles.logoIcon} />
          <span>BuildRight <span style={styles.logoAccent}>Engineering</span></span>
        </Link>

        {/* Desktop Links */}
        <ul style={styles.links}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                style={({ isActive }) => ({
                  ...styles.link,
                  color: isActive ? '#f59e0b' : '#fff',
                  borderBottom: isActive ? '2px solid #f59e0b' : '2px solid transparent',
                })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link to="/contact" className="btn-primary" style={{ display: 'none', ...styles.cta }}>
          Get a Quote
        </Link>

        {/* Mobile Menu Toggle */}
        <button style={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={styles.mobileLink}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary" onClick={() => setIsOpen(false)}>
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  )
}

const styles = {
  nav: {
    background: '#1a2b5e',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '70px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#fff',
    fontSize: '1.3rem',
    fontWeight: '700',
  },
  logoIcon: { color: '#f59e0b', fontSize: '1.8rem' },
  logoAccent: { color: '#f59e0b' },
  links: {
    display: 'flex',
    listStyle: 'none',
    gap: '2rem',
  },
  link: {
    color: '#fff',
    fontWeight: '500',
    padding: '4px 0',
    transition: 'color 0.3s',
    fontSize: '0.95rem',
  },
  cta: { padding: '10px 20px', fontSize: '0.9rem' },
  toggle: {
    background: 'none',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    display: 'none',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    padding: '1.5rem 2rem',
    background: '#152348',
  },
  mobileLink: {
    color: '#fff',
    fontSize: '1.1rem',
    fontWeight: '500',
  },
}

export default Navbar