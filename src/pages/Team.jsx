import TeamCard from '../components/TeamCard'
import { FaLinkedin, FaEnvelope } from 'react-icons/fa'

const teamMembers = [
  {
    id: 1,
    name: 'Eng. Meshack Otieno',
    role: 'CEO & Lead Electrical Engineer',
    exp: '1 Experience',
    education: 'BSn Electrical Engineering,  Moi University',
    speciality: 'General , Bridges & Infrastructure',
    image: '/images/team/john.jpg',
    initials: 'MO',
  },
  {
    id: 2,
    name: 'Eng. Mary Wanjiku',
    role: 'Senior Structural Engineer',
    exp: '15 Years Experience',
    education: 'MSc Structural Engineering, UoN',
    speciality: 'Building Structures & Foundation Design',
    image: '/images/team/mary.jpg',
    initials: 'MW',
  },
  {
    id: 3,
    name: 'Eng. David Kamau',
    role: 'Project Manager',
    exp: '12 Years Experience',
    education: 'BSc Civil Engineering, JKUAT',
    speciality: 'Project Planning & Site Supervision',
    image: '/images/team/david.jpg',
    initials: 'DK',
  },
  {
    id: 4,
    name: 'Eng. Grace Achieng',
    role: 'Environmental Engineer',
    exp: '10 Years Experience',
    education: 'BSc Environmental Engineering, Moi University',
    speciality: 'EIA Reports & Sustainable Design',
    image: '/images/team/grace.jpg',
    initials: 'GA',
  },
  {
    id: 5,
    name: 'Eng. Peter Mwangi',
    role: 'Land Surveyor',
    exp: '8 Years Experience',
    education: 'BSc Geomatic Engineering, UoN',
    speciality: 'Topographic & Boundary Surveys',
    image: '/images/team/peter.jpg',
    initials: 'PM',
  },
  {
    id: 6,
    name: 'Eng. Susan Chebet',
    role: 'Mechanical Engineer',
    exp: '9 Years Experience',
    education: 'BSc Mechanical Engineering, JKUAT',
    speciality: 'HVAC & Mechanical Systems',
    image: '/images/team/susan.jpg',
    initials: 'SC',
  },
]

const Team = () => {
  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Our Team</h1>
        <p style={styles.headerSub}>Meet the expert engineers behind every successful project</p>
      </div>

      {/* Team Grid */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Expert Engineers</h2>
          <p className="section-subtitle">Registered professionals with decades of combined experience</p>
          <div className="grid-3">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Team */}
      <section className="section" style={{ background: '#f8fafc' }}>
        <div className="container">
          <h2 className="section-title">Why Our Team Stands Out</h2>
          <p className="section-subtitle">What makes BuildRight engineers different</p>
          <div className="grid-3">
            {[
              { title: 'EBK Registered', desc: 'All our engineers are fully registered with the Engineers Board of Kenya.' },
              { title: 'Continuous Training', desc: 'We invest in ongoing professional development for all our staff.' },
              { title: 'Local Expertise', desc: 'Deep knowledge of Kenyan terrain, regulations, and construction standards.' },
            ].map((item) => (
              <div key={item.title} style={styles.featureCard}>
                <h3 style={styles.featureTitle}>✅ {item.title}</h3>
                <p style={{ color: '#6b7280', lineHeight: '1.7' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Banner */}
      <section style={styles.joinBanner}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', marginBottom: '1rem' }}>
            Join Our Team
          </h2>
          <p style={{ color: '#bfd3f5', marginBottom: '2rem', fontSize: '1.1rem' }}>
            We are always looking for talented engineers to join our growing team.
          </p>
          <a href="mailto:careers@buildright.co.ke" className="btn-primary">
            Send Your CV 📩
          </a>
        </div>
      </section>
    </div>
  )
}

const styles = {
  header: { background: 'linear-gradient(135deg, #1a2b5e, #2563eb)', padding: '80px 0', textAlign: 'center' },
  headerTitle: { color: '#fff', fontSize: '2.8rem', fontWeight: '800' },
  headerSub: { color: '#bfd3f5', fontSize: '1.1rem', marginTop: '1rem' },
  featureCard: { background: '#fff', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 15px rgba(0,0,0,0.07)' },
  featureTitle: { color: '#1a2b5e', fontWeight: '700', fontSize: '1.1rem', marginBottom: '10px' },
  joinBanner: { background: 'linear-gradient(135deg, #0f1b3d, #1a2b5e)', padding: '80px 0' },
}

export default Team