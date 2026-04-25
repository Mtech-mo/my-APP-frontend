const ServiceCard = ({ icon, title, desc, features }) => {
  return (
    <div style={styles.card}>
      <div style={styles.iconBox}>{icon}</div>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.desc}>{desc}</p>
      {features && (
        <ul style={styles.list}>
          {features.map((f) => (
            <li key={f} style={styles.listItem}>✅ {f}</li>
          ))}
        </ul>
      )}
      <button style={styles.btn}>Learn More →</button>
    </div>
  )
}

const styles = {
  card: { background: '#fff', borderRadius: '14px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', border: '1px solid #e5e7eb', transition: 'transform 0.3s, box-shadow 0.3s', display: 'flex', flexDirection: 'column' },
  iconBox: { color: '#1a2b5e', background: '#eff6ff', padding: '16px', borderRadius: '12px', width: 'fit-content', marginBottom: '1.2rem' },
  title: { color: '#1a2b5e', fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px' },
  desc: { color: '#6b7280', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1rem', flex: 1 },
  list: { listStyle: 'none', padding: 0, marginBottom: '1.5rem' },
  listItem: { color: '#374151', fontSize: '0.88rem', marginBottom: '6px' },
  btn: { background: 'transparent', color: '#1a2b5e', border: '2px solid #1a2b5e', padding: '10px 20px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s', fontSize: '0.9rem' },
}

export default ServiceCard