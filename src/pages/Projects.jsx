import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'

const allProjects = [
  {
    id: 1,
    title: 'Nairobi Bypass Road',
    category: 'Civil Engineering',
    location: 'Nairobi, Kenya',
    year: '2023',
    status: 'Completed',
    desc: 'Design and construction of a 12km bypass road with drainage systems and street lighting.',
    image: '/images/projects/road.jpg',
  },
  {
    id: 2,
    title: 'Westlands Office Complex',
    category: 'Structural Design',
    location: 'Westlands, Nairobi',
    year: '2023',
    status: 'Completed',
    desc: 'Structural design and supervision of a 10-storey commercial office building.',
    image: '/images/projects/building.jpg',
  },
  {
    id: 3,
    title: 'Mombasa Water Supply',
    category: 'Civil Engineering',
    location: 'Mombasa, Kenya',
    year: '2022',
    status: 'Completed',
    desc: 'Design and installation of water supply network serving 50,000 residents.',
    image: '/images/projects/water.jpg',
  },
  {
    id: 4,
    title: 'Thika Road Bridge',
    category: 'Structural Design',
    location: 'Thika, Kenya',
    year: '2024',
    status: 'Ongoing',
    desc: 'Construction of a 200m highway bridge over Thika River with modern safety features.',
    image: '/images/projects/bridge.jpg',
  },
  {
    id: 5,
    title: 'Karen Residential Estate',
    category: 'Project Management',
    location: 'Karen, Nairobi',
    year: '2024',
    status: 'Ongoing',
    desc: 'Project management of a 50-unit luxury residential estate including roads and utilities.',
    image: '/images/projects/estate.jpg',
  },
  {
    id: 6,
    title: 'Nakuru Solar Plant',
    category: 'Environmental Engineering',
    location: 'Nakuru, Kenya',
    year: '2022',
    status: 'Completed',
    desc: 'Environmental impact assessment and civil works for a 5MW solar power plant.',
    image: '/images/projects/solar.jpg',
  },
]

const categories = ['All', 'Civil Engineering', 'Structural Design', 'Project Management', 'Environmental Engineering']

const Projects = () => {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === active)

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Our Projects</h1>
        <p style={styles.headerSub}>A showcase of our engineering work across Kenya and East Africa</p>
      </div>

      <section className="section">
        <div className="container">

          {/* Filter Buttons */}
          <div style={styles.filterRow}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  ...styles.filterBtn,
                  background: active === cat ? '#1a2b5e' : '#f1f5f9',
                  color: active === cat ? '#f59e0b' : '#374151',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Stats Bar */}
          <div style={styles.statsBar}>
            {[
              { number: '200+', label: 'Projects Done' },
              { number: 'KSh 2B+', label: 'Projects Value' },
              { number: '10+', label: 'Counties Covered' },
              { number: '98%', label: 'On-Time Delivery' },
            ].map((s) => (
              <div key={s.label} style={styles.statItem}>
                <h3 style={styles.statNum}>{s.number}</h3>
                <p style={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  header: { background: 'linear-gradient(135deg, #1a2b5e, #2563eb)', padding: '80px 0', textAlign: 'center' },
  headerTitle: { color: '#fff', fontSize: '2.8rem', fontWeight: '800' },
  headerSub: { color: '#bfd3f5', fontSize: '1.1rem', marginTop: '1rem' },
  filterRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '3rem' },
  filterBtn: { padding: '10px 22px', borderRadius: '25px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem', transition: 'all 0.3s' },
  statsBar: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', background: 'linear-gradient(135deg,#1a2b5e,#2563eb)', borderRadius: '16px', padding: '2.5rem', marginTop: '4rem', textAlign: 'center' },
  statItem: {},
  statNum: { color: '#f59e0b', fontSize: '2.2rem', fontWeight: '800' },
  statLabel: { color: '#bfd3f5', fontSize: '0.9rem', marginTop: '4px' },
}

export default Projects