import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/contact`, form)
      toast.success('Message sent! We will contact you shortly.')
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
    } catch {
      toast.error('Failed to send. Please try again or call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Contact Us</h1>
        <p style={styles.headerSub}>Get in touch for a free consultation and project quote</p>
      </div>

      <section className="section">
        <div className="container" style={styles.grid}>

          {/* Contact Info */}
          <div>
            <h2 style={{ color: '#1a2b5e', marginBottom: '2rem', fontSize: '1.8rem' }}>Get In Touch</h2>
            {[
              { icon: <FaPhone />, label: 'Phone', value: '+254 706247561' },
              { icon: <FaEnvelope />, label: 'Email', value: 'otienomeshack099@gmail.com' },
              { icon: <FaMapMarkerAlt />, label: 'Office', value: 'Kisumu, Kenya' },
              { icon: <FaClock />, label: 'Working Hours', value: 'Mon–Fri: 8am – 6pm' },
            ].map((item) => (
              <div key={item.label} style={styles.infoCard}>
                <div style={styles.infoIcon}>{item.icon}</div>
                <div>
                  <p style={styles.infoLabel}>{item.label}</p>
                  <p style={styles.infoValue}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div style={styles.formBox}>
            <h2 style={{ color: '#1a2b5e', marginBottom: '1.5rem' }}>Send Us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-2" style={{ marginBottom: '1rem' }}>
                <input style={styles.input} name="name" placeholder="Full Name *" value={form.name} onChange={handleChange} required />
                <input style={styles.input} name="email" type="email" placeholder="Email Address *" value={form.email} onChange={handleChange} required />
              </div>
              <input style={{ ...styles.input, width: '100%', marginBottom: '1rem' }} name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
              <select style={{ ...styles.input, width: '100%', marginBottom: '1rem' }} name="service" value={form.service} onChange={handleChange} required>
                <option value="">Select Service *</option>
                <option>Electrical Power Systems</option>
                <option>Solar & Renewable Energy</option>
                <option>Industrial Automation</option>
                <option>EV Charging Solutions</option>
                <option>Smart Systems & Automation</option>
                <option>Energy Management & Consultancy</option>
              </select>
              <textarea style={{ ...styles.input, width: '100%', height: '140px', resize: 'vertical', marginBottom: '1.5rem' }} name="message" placeholder="Tell us about your project *" value={form.message} onChange={handleChange} required />
              <button type="submit" className="btn-primary" style={{ width: '100%', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                {loading ? 'Sending...' : 'Send Message 📩'}
              </button>
            </form>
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
  grid: { display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'start' },
  infoCard: { display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.5rem', background: '#f8fafc', padding: '1.2rem', borderRadius: '10px' },
  infoIcon: { background: '#1a2b5e', color: '#f59e0b', padding: '12px', borderRadius: '8px', fontSize: '1.2rem' },
  infoLabel: { color: '#6b7280', fontSize: '0.85rem', marginBottom: '2px' },
  infoValue: { color: '#1f2937', fontWeight: '600' },
  formBox: { background: '#fff', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' },
  input: { width: '100%', padding: '12px 16px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '0.95rem', outline: 'none', background: '#f9fafb' },
}

export default Contact