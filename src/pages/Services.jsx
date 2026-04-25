import {
  FaBolt,
  FaSolarPanel,
  FaCogs,
  FaChargingStation,
  FaLightbulb,
  FaChartLine
} from "react-icons/fa";

const services = [
  { icon: <FaBolt size={50} />, title: 'Electrical Power Systems', desc: 'Design, installation, and maintenance of electrical power systems for residential, commercial, and industrial applications.', features: ['EV Charger Installation',
      'Energy Monitoring',
      'Smart Charging Systems',
      'Maintenance Services'] },
  { icon: <FaSolarPanel size={50} />, title:'Solar & Renewable Energy' , desc: 'Sustainable energy solutions including solar system design, installation, and performance monitoring.', features: [ 'Solar PV Installation',
      'Inverter & Battery Systems',
      'Hybrid Power Systems',
      'Energy Storage Solutions'
    ] },
  { icon: <FaCogs size={50} />, title: 'Industrial Automation', desc: 'Automation of industrial processes using modern control systems for efficiency and reliability.', features: [ 'PLC Programming',
      'Motor Control Systems',
      'SCADA Systems',
      'Process Automation'] },
  { icon: <FaChargingStation size={50} />, title: 'EV Charging Solutions', desc: 'Installation and management of electric vehicle charging infrastructure for homes and businesses.', features: ['EV Charger Installation',
      'Energy Monitoring',
      'Smart Charging Systems',
      'Maintenance Services'] },
  { icon: <FaLightbulb size={50} />, title:'Smart Systems & Automation' , desc:  'Modern smart technologies for homes and buildings to enhance convenience, safety, and energy efficiency.', features: [ 'Smart Home Systems',
      'Lighting Automation',
      'Security & Access Control',
      'IoT Integration'] },
  { icon: <FaChartLine size={50} />, title:'Energy Management & Consultancy' , desc: 'Professional advisory services to optimize energy usage, reduce costs, and improve system performance.' , features: ['Energy Audits',
      'Power Factor Correction',
      'Efficiency Optimization',
      'Technical Consultancy'] },
]

const Services = () => {
  return (
    <div>
      {/* Page Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Our Services</h1>
        <p style={styles.headerSub}>Comprehensive engineering solutions across multiple disciplines</p>
      </div>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="grid-3">
            {services.map((s) => (
              <div key={s.title} style={styles.card}>
                <div style={styles.icon}>{s.icon}</div>
                <h3 style={styles.cardTitle}>{s.title}</h3>
                <p style={styles.cardDesc}>{s.desc}</p>
                <ul style={styles.featureList}>
                  {s.features.map((f) => (
                    <li key={f} style={styles.featureItem}>✅ {f}</li>
                  ))}
                </ul>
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
  card: { background: '#fff', borderRadius: '12px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', transition: 'transform 0.3s, box-shadow 0.3s', border: '1px solid #e5e7eb' },
  icon: { color: '#1a2b5e', marginBottom: '1rem' },
  cardTitle: { fontSize: '1.3rem', fontWeight: '700', color: '#1a2b5e', marginBottom: '0.8rem' },
  cardDesc: { color: '#6b7280', fontSize: '0.95rem', marginBottom: '1.2rem', lineHeight: '1.7' },
  featureList: { listStyle: 'none', padding: 0 },
  featureItem: { color: '#374151', fontSize: '0.9rem', marginBottom: '6px' },
}

export default Services