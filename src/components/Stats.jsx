import { useEffect, useRef, useState } from 'react'

const statsData = [
  { number: 15, suffix: '+', label: 'Years Experience' },
  { number: 200, suffix: '+', label: 'Projects Completed' },
  { number: 50, suffix: '+', label: 'Expert Engineers' },
  { number: 98, suffix: '%', label: 'Client Satisfaction' },
]

const Stats = () => {
  const [counts, setCounts] = useState(statsData.map(() => 0))
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        statsData.forEach((stat, i) => {
          let start = 0
          const step = Math.ceil(stat.number / 50)
          const timer = setInterval(() => {
            start += step
            if (start >= stat.number) {
              start = stat.number
              clearInterval(timer)
            }
            setCounts((prev) => {
              const updated = [...prev]
              updated[i] = start
              return updated
            })
          }, 30)
        })
      }
    }, { threshold: 0.3 })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} style={styles.section}>
      <div className="container" style={styles.grid}>
        {statsData.map((stat, i) => (
          <div key={stat.label} style={styles.item}>
            <h2 style={styles.number}>
              {counts[i]}{stat.suffix}
            </h2>
            <p style={styles.label}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const styles = {
  section: { background: '#1a2b5e', padding: '60px 0' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem', textAlign: 'center' },
  item: { color: '#fff' },
  number: { fontSize: '3rem', fontWeight: '800', color: '#f59e0b' },
  label: { color: '#bfd3f5', fontSize: '1rem', marginTop: '6px' },
}

export default Stats