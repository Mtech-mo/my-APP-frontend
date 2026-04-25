import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

const ProjectCard = ({ project }) => {
  return (
    <div style={styles.card}>
      {/* Image */}
      <div style={styles.imageBox}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            style={styles.image}
            onError={(e) => { e.target.style.display = 'none' }}
          />
        ) : (
          <div style={styles.placeholder}>🏗️</div>
        )}
        {/* Status Badge */}
        <span style={{
          ...styles.badge,
          background: project.status === 'Completed' ? '#16a34a' : '#f59e0b',
        }}>
          {project.status}
        </span>
      </div>

      {/* Content */}
      <div style={styles.content}>
        <span style={styles.category}>{project.category}</span>
        <h3 style={styles.title}>{project.title}</h3>
        <p style={styles.desc}>{project.desc}</p>

        <div style={styles.meta}>
          <span style={styles.metaItem}>
            <FaMapMarkerAlt style={{ color: '#f59e0b' }} /> {project.location}
          </span>
          <span style={styles.metaItem}>
            <FaCalendarAlt style={{ color: '#f59e0b' }} /> {project.year}
          </span>
        </div>
      </div>
    </div>
  )
}

const styles = {
  card: { background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.09)', transition: 'transform 0.3s, box-shadow 0.3s', border: '1px solid #e5e7eb' },
  imageBox: { position: 'relative', height: '200px', background: '#e5e7eb', overflow: 'hidden' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  placeholder: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '4rem', background: 'linear-gradient(135deg, #1a2b5e22, #2563eb22)' },
  badge: { position: 'absolute', top: '12px', right: '12px', color: '#fff', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700' },
  content: { padding: '1.5rem' },
  category: { color: '#2563eb', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' },
  title: { color: '#1a2b5e', fontSize: '1.15rem', fontWeight: '700', margin: '8px 0' },
  desc: { color: '#6b7280', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1rem' },
  meta: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  metaItem: { display: 'flex', alignItems: 'center', gap: '6px', color: '#374151', fontSize: '0.85rem' },
}

export default ProjectCard