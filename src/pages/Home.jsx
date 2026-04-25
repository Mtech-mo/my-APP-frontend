import { Link } from 'react-router-dom'
import {  FaCheckCircle, FaBolt,
  FaSolarPanel,
  FaCogs,
  FaChargingStation,
  FaLightbulb } from 'react-icons/fa'

const stats = [
  { number: '15+', label: 'Years Experience' },
  { number: '200+', label: 'Projects Completed' },
  { number: '50+', label: 'Expert Engineers' },
  { number: '98%', label: 'Client Satisfaction' },
]

const services = [
  { icon: <FaBolt size={40} />, title: 'Electrica Power Systems', desc: 'Design, installation, and maintenance of electrical power systems for residential, commercial, and industrial applications.' },
  { icon: <FaSolarPanel size={40} />, title: 'Solar & Renewable Energy', desc: 'Sustainable energy solutions including solar system design, installation, and performance monitoring.' },
  { icon: <FaCogs size={40} />, title: 'Industrial Automation', desc: 'Automation of industrial processes using modern control systems for efficiency and reliability' },
  { icon: < FaLightbulb size={40} />, title: 'EV Charging Solutions', desc: 'Installation and management of electric vehicle charging infrastructure for homes and businesses.' },
]

const Home = () => {
  return (
    <div>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <p style={styles.heroTag}>🏆 Kenya's Trusted Engineering Firm</p>
          <h1 style={styles.heroTitle}>
            Building Structures That <span style={{ color: '#f59e0b' }}>Stand the Test</span> of Time
          </h1>
          <p style={styles.heroSubtitle}>
            From concept to completion, Upsilon Engineering delivers precision, innovation, and excellence in every project across East Africa.
          </p>
          <div style={styles.heroBtns}>
            <Link to="/projects" className="btn-primary">View Our Projects</Link>
            <Link to="/contact" className="btn-outline">Get a Free Quote</Link>
          </div>
          <div style={styles.heroChecks}>
            {['Licensed & Registered', 'ISO Certified', '24/7 Support'].map((item) => (
              <div key={item} style={styles.checkItem}>
                <FaCheckCircle style={{ color: '#f59e0b' }} /> <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section style={styles.statsSection}>
        <div className="container" style={styles.statsGrid}>
          {stats.map((stat) => (
            <div key={stat.label} style={styles.statItem}>
              <h2 style={styles.statNumber}>{stat.number}</h2>
              <p style={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <h2 className="section-title">What We Do</h2>
          <p className="section-subtitle">Comprehensive engineering solutions tailored to your needs</p>
          <div className="grid-2">
            {services.map((s) => (
              <div key={s.title} style={styles.serviceCard}>
                <div style={styles.serviceIcon}>{s.icon}</div>
                <div>
                  <h3 style={styles.serviceTitle}>{s.title}</h3>
                  <p style={{ color: '#6b7280' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/services" className="btn-primary">See All Services</Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={styles.cta}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>
            Ready to Start Your Project?
          </h2>
          <p style={{ color: '#ccc', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Contact our team of experts today for a free consultation and quote.
          </p>
          <Link to="/contact" className="btn-primary">Contact Us Today</Link>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #1a2b5e 0%, #2563eb 100%)',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    padding: '80px 0',
  },
  heroContent: { color: '#fff', maxWidth: '750px' },
  heroTag: { background: 'rgba(245,158,11,0.2)', color: '#f59e0b', padding: '8px 16px', borderRadius: '20px', display: 'inline-block', marginBottom: '1.5rem', fontWeight: '600' },
  heroTitle: { fontSize: '3.2rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '1.5rem' },
  heroSubtitle: { fontSize: '1.15rem', color: '#bfd3f5', marginBottom: '2rem', lineHeight: '1.8' },
  heroBtns: { display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' },
  heroChecks: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },
  checkItem: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' },
  statsSection: { background: '#1a2b5e', padding: '50px 0' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' },
  statItem: { color: '#fff' },
  statNumber: { fontSize: '3rem', fontWeight: '800', color: '#f59e0b' },
  statLabel: { color: '#bbb', fontSize: '1rem', marginTop: '4px' },
  serviceCard: { display: 'flex', gap: '1.5rem', alignItems: 'flex-start', background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', transition: 'transform 0.3s' },
  serviceIcon: { color: '#1a2b5e', flexShrink: 0 },
  serviceTitle: { fontSize: '1.2rem', fontWeight: '700', color: '#1a2b5e', marginBottom: '8px' },
  cta: { background: 'linear-gradient(135deg, #0f1b3d 0%, #1a2b5e 100%)', padding: '80px 0' },
}

export default Home