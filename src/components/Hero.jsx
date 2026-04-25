import { Link } from 'react-router-dom'
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa'

const Hero = () => {
  return (
    <section style={styles.hero}>
      {/* Background overlay */}
      <div style={styles.overlay} />

      <div className="container" style={styles.content}>
        <p style={styles.tag}>🏆 Kenya's Trusted Engineering Firm</p>

        <h1 style={styles.title}>
          Building Structures That{' '}
          <span style={{ color: '#f59e0b' }}>Stand the Test</span>{' '}
          of Time
        </h1>

        <p style={styles.subtitle}>
          From concept to completion, BuildRight Engineering delivers precision,
          innovation, and excellence in every project across East Africa.
        </p>

        <div style={styles.buttons}>
          <Link to="/projects" className="btn-primary">
            View Our Projects <FaArrowRight style={{ marginLeft: '8px' }} />
          </Link>
          <Link to="/contact" className="btn-outline">
            Get a Free Quote
          </Link>
        </div>

        <div style={styles.checks}>
          {['EBK Licensed & Registered', 'ISO 9001 Certified', '24/7 Site Support'].map((item) => (
            <div key={item} style={styles.checkItem}>
              <FaCheckCircle style={{ color: '#f59e0b' }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  hero: {
    position: 'relative',
    minHeight: '92vh',
    background: 'linear-gradient(135deg, #1a2b5e 0%, #2563eb 60%, #1e40af 100%)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'url(/images/hero-bg.jpg) center/cover no-repeat',
    opacity: 0.15,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    color: '#fff',
    maxWidth: '800px',
    padding: '80px 0',
  },
  tag: {
    background: 'rgba(245,158,11,0.2)',
    color: '#f59e0b',
    padding: '8px 18px',
    borderRadius: '25px',
    display: 'inline-block',
    fontWeight: '700',
    fontSize: '0.95rem',
    marginBottom: '1.5rem',
    border: '1px solid rgba(245,158,11,0.3)',
  },
  title: {
    fontSize: '3.5rem',
    fontWeight: '900',
    lineHeight: '1.15',
    marginBottom: '1.5rem',
  },
  subtitle: {
    fontSize: '1.15rem',
    color: '#bfd3f5',
    lineHeight: '1.9',
    marginBottom: '2.5rem',
    maxWidth: '600px',
  },
  buttons: { display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem', alignItems: 'center' },
  checks: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },
  checkItem: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' },
}

export default Hero