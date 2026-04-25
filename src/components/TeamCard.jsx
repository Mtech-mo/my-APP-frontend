import { FaEnvelope, FaLinkedin } from 'react-icons/fa'

const TeamCard = ({ member }) => {
  return (
    <div style={styles.card}>
      {/* Avatar / Image */}
      <div style={styles.avatarBox}>
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            style={styles.image}
            onError={(e) => { e.target.style.display = 'none' }}
          />
        ) : (
          <div style={styles.initials}>{member.initials}</div>
        )}
      </div>

      {/* Info */}
      <h3 style={styles.name}>{member.name}</h3>
      <p style={styles.role}>{member.role}</p>
      <p style={styles.exp}>{member.exp}</p>

      <div style={styles.divider} />

      <p style={styles.education}>🎓 {member.education}</p>
      <p style={styles.speciality}>⚙️ {member.speciality}</p>

      {/* Social Icons */}
      <div style={styles.socials}>
        <a href={`mailto:info@buildright.co.ke`} style={styles.socialBtn}>
          <FaEnvelope />
        </a>
        <a href="#" style={styles.socialBtn}>
          <FaLinkedin />
        </a>
      </div>
    </div>
  )
}

const styles = {
  card: { background: '#fff', borderRadius: '16px', padding: '2rem', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #e5e7eb', transition: 'transform 0.3s' },
  avatarBox: { width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 1.2rem', overflow: 'hidden', border: '4px solid #1a2b5e' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  initials: { width: '100%', height: '100%', background: 'linear-gradient(135deg, #1a2b5e, #2563eb)', color: '#f59e0b', fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  name: { color: '#1a2b5e', fontWeight: '700', fontSize: '1.1rem', marginBottom: '4px' },
  role: { color: '#2563eb', fontSize: '0.9rem', fontWeight: '600', marginBottom: '4px' },
  exp: { color: '#f59e0b', fontSize: '0.85rem', fontWeight: '600', marginBottom: '1rem' },
  divider: { height: '1px', background: '#e5e7eb', margin: '1rem 0' },
  education: { color: '#6b7280', fontSize: '0.82rem', marginBottom: '6px', textAlign: 'left' },
  speciality: { color: '#6b7280', fontSize: '0.82rem', textAlign: 'left', marginBottom: '1.2rem' },
  socials: { display: 'flex', justifyContent: 'center', gap: '12px' },
  socialBtn: { background: '#1a2b5e', color: '#f59e0b', padding: '10px', borderRadius: '8px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' },
}

export default TeamCard