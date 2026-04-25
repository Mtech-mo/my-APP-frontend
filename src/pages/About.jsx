import { FaCheckCircle, FaHardHat, FaUsers, FaLeaf } from 'react-icons/fa'

const values = [
  { icon: <FaHardHat size={30} />, title: 'Safety First', desc: 'Every project is executed with the highest safety standards to protect our workers and clients.' },
  { icon: <FaCheckCircle size={30} />, title: 'Quality Excellence', desc: 'We deliver nothing short of excellence in every design, structure, and project we handle.' },
  { icon: <FaUsers size={30} />, title: 'Client Focused', desc: 'Our clients are at the heart of everything we do. We listen, plan, and deliver beyond expectations.' },
  { icon: <FaLeaf size={30} />, title: 'Sustainability', desc: 'We design with the environment in mind, creating structures that are green and future-proof.' },
]

const team = [
  { name: 'Eng. John Otieno', role: 'CEO & Lead Civil Engineer', exp: '20 years experience' },
  { name: 'Eng. Mary Wanjiku', role: 'Structural Engineer', exp: '15 years experience' },
  { name: 'Eng. David Kamau', role: 'Project Manager', exp: '12 years experience' },
]

const About = () => {
  return (
    <div>
      {/* Page Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>About Us</h1>
        <p style={styles.headerSub}>
          Learn more about Upsilon Engineering — who we are, what we stand for, and why clients trust us
        </p>
      </div>

      {/* Who We Are */}
      <section className="section">
        <div className="container" style={styles.aboutGrid}>
          <div>
            <h2 style={styles.sectionHeading}>Who We Are</h2>
            <p style={styles.para}>
              Upsilon Engineering is a fully registered and licensed engineering firm based in Kisumu, Kenya.
              With over 15 years of experience, we have delivered hundreds of successful projects across East Africa
              ranging from roads and bridges to commercial buildings and water systems.
            </p>
            <p style={styles.para}>
              We are proudly registered with the <strong>Engineers Board of Kenya (EBK)</strong> and committed
              to upholding the highest professional and ethical standards in every project we undertake.
            </p>
            <div style={styles.badges}>
              {['EBK Registered', 'ISO 9001 Certified', '200+ Projects', '15+ Years'].map((b) => (
                <span key={b} style={styles.badge}>{b}</span>
              ))}
            </div>
          </div>

          {/* Stats Box */}
          <div style={styles.statsBox}>
            {[
              { number: '15+', label: 'Years in Business' },
              { number: '200+', label: 'Projects Completed' },
              { number: '50+', label: 'Expert Engineers' },
              { number: '98%', label: 'Client Satisfaction' },
            ].map((s) => (
              <div key={s.label} style={styles.statItem}>
                <h3 style={styles.statNumber}>{s.number}</h3>
                <p style={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section style={styles.missionSection}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>Our Mission</h2>
          <p style={{ color: '#bfd3f5', fontSize: '1.1rem', lineHeight: '1.9' }}>
            To deliver innovative, safe, and sustainable engineering solutions that transform communities,
            drive economic growth, and improve the quality of life across Kenya and East Africa.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-subtitle">The principles that guide every decision we make</p>
          <div className="grid-2">
            {values.map((v) => (
              <div key={v.title} style={styles.valueCard}>
                <div style={styles.valueIcon}>{v.icon}</div>
                <div>
                  <h3 style={styles.valueTitle}>{v.title}</h3>
                  <p style={{ color: '#6b7280', lineHeight: '1.7' }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Leadership</h2>
          <p className="section-subtitle">Experienced professionals driving excellence</p>
          <div className="grid-3">
            {team.map((member) => (
              <div key={member.name} style={styles.teamCard}>
                {/* Avatar placeholder */}
                <div style={styles.avatar}>
                  {member.name.split(' ')[1][0]}{member.name.split(' ')[2][0]}
                </div>
                <h3 style={styles.memberName}>{member.name}</h3>
                <p style={styles.memberRole}>{member.role}</p>
                <p style={styles.memberExp}>{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  header: {
    background: 'linear-gradient(135deg, #1a2b5e, #2563eb)',
    padding: '80px 0',
    textAlign: 'center',
  },
  headerTitle: { color: '#fff', fontSize: '2.8rem', fontWeight: '800' },
  headerSub: { color: '#bfd3f5', fontSize: '1.1rem', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' },
  aboutGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' },
  sectionHeading: { color: '#1a2b5e', fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' },
  para: { color: '#6b7280', lineHeight: '1.9', marginBottom: '1rem' },
  badges: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '1.5rem' },
  badge: { background: '#1a2b5e', color: '#f59e0b', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' },
  statsBox: { background: 'linear-gradient(135deg, #1a2b5e, #2563eb)', borderRadius: '16px', padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' },
  statItem: { textAlign: 'center', padding: '1rem' },
  statNumber: { color: '#f59e0b', fontSize: '2.5rem', fontWeight: '800' },
  statLabel: { color: '#bfd3f5', fontSize: '0.9rem', marginTop: '4px' },
  missionSection: { background: 'linear-gradient(135deg, #0f1b3d, #1a2b5e)', padding: '80px 0' },
  valueCard: { display: 'flex', gap: '1.5rem', background: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.07)', alignItems: 'flex-start' },
  valueIcon: { color: '#1a2b5e', background: '#eff6ff', padding: '14px', borderRadius: '10px', flexShrink: 0 },
  valueTitle: { color: '#1a2b5e', fontWeight: '700', fontSize: '1.1rem', marginBottom: '8px' },
  teamCard: { background: '#fff', borderRadius: '12px', padding: '2rem', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.07)', border: '1px solid #e5e7eb' },
  avatar: { width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #1a2b5e, #2563eb)', color: '#f59e0b', fontSize: '1.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' },
  memberName: { color: '#1a2b5e', fontWeight: '700', fontSize: '1.1rem', marginBottom: '6px' },
  memberRole: { color: '#2563eb', fontSize: '0.9rem', marginBottom: '6px' },
  memberExp: { color: '#6b7280', fontSize: '0.85rem' },
}

export default About