import { Link } from 'react-router-dom'
import { FaHardHat, FaPhone, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaFacebook, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container">
        <div style={styles.grid}>

          {/* Brand */}
          <div>
            <div style={styles.logo}>
              <FaHardHat style={{ color: '#f59e0b', fontSize: '1.8rem' }} />
              <span style={styles.logoText}>Upsion <span style={{ color: '#f59e0b' }}>Engineering</span></span>
            </div>
            <p style={styles.tagline}>
              Building Kenya's future through innovative, sustainable, and precision engineering solutions.
            </p>
            <div style={styles.socials}>
              <a href="#" style={styles.socialIcon}><FaLinkedin /></a>
              <a href="#" style={styles.socialIcon}><FaFacebook /></a>
              <a href="#" style={styles.socialIcon}><FaTwitter /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={styles.heading}>Quick Links</h4>
            {['/', '/about', '/services', '/projects', '/team', '/contact'].map((path, i) => (
              <Link key={path} to={path} style={styles.link}>
                {['Home', 'About Us', 'Services', 'Projects', 'Our Team', 'Contact'][i]}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={styles.heading}>Our Services</h4>
            {['Electrical Power Systems', 'Solar & Renewable Energy', 'Industrial Automation',
              'EV Charging Solutions', 'Smart Systems & Automation', 'Energy Management & Consultancy'].map((s) => (
              <p key={s} style={styles.link}>{s}</p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={styles.heading}>Contact Us</h4>
            <div style={styles.contactItem}>
              <FaMapMarkerAlt style={styles.contactIcon} />
              <span>Kisumu, Kenya</span>
            </div>
            <div style={styles.contactItem}>
              <FaPhone style={styles.contactIcon} />
              <span>+254 706247561</span>
            </div>
            <div style={styles.contactItem}>
              <FaEnvelope style={styles.contactIcon} />
              <span>otienomeshack099@gmail.com</span>
            </div>
          </div>
        </div>

        
        <div style={styles.bottom}>
          <p>© {new Date().getFullYear()} Upsilon Engineering. All rights reserved.</p>
          <p>Registered Engineering Firm — Kenya Engineers Board</p>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: { background: '#0f1b3d', color: '#ccc', paddingTop: '60px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', paddingBottom: '40px' },
  logo: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' },
  logoText: { color: '#fff', fontSize: '1.2rem', fontWeight: '700' },
  tagline: { fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '1rem' },
  socials: { display: 'flex', gap: '12px' },
  socialIcon: { color: '#f59e0b', fontSize: '1.3rem', transition: 'color 0.3s' },
  heading: { color: '#fff', fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', borderBottom: '2px solid #f59e0b', paddingBottom: '6px' },
  link: { display: 'block', color: '#bbb', fontSize: '0.9rem', marginBottom: '8px', cursor: 'pointer' },
  contactItem: { display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '12px', fontSize: '0.9rem' },
  contactIcon: { color: '#f59e0b', marginTop: '3px', flexShrink: 0 },
  bottom: { borderTop: '1px solid #2a3a6b', padding: '20px 0', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', flexWrap: 'wrap', gap: '10px' },
}

export default Footer