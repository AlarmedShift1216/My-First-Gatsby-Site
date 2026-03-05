import * as React from 'react'
import Layout from '../components/layout'
import { Link } from 'gatsby'

const styles = {
  hero: {
    textAlign: 'center',
    padding: '4rem 1rem 3rem',
  },
  puck: {
    fontSize: '5rem',
    display: 'block',
    marginBottom: '1.5rem',
    animation: 'puckSpin 3s linear infinite',
  },
  heroTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    fontWeight: 900,
    color: '#ffffff',
    margin: '0 0 0.5rem',
    letterSpacing: '-0.02em',
    lineHeight: 1.1,
  },
  heroAccent: {
    color: '#c8102e',
  },
  heroSub: {
    color: '#9ba3b8',
    fontSize: '1.2rem',
    margin: '0.75rem 0 2.5rem',
    fontStyle: 'italic',
  },
  ctaRow: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  ctaPrimary: {
    background: '#c8102e',
    color: '#ffffff',
    padding: '0.75rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '1rem',
    letterSpacing: '0.05em',
    transition: 'background 0.2s, transform 0.1s',
    display: 'inline-block',
  },
  ctaSecondary: {
    background: 'rgba(255,255,255,0.07)',
    color: '#e8eaf0',
    padding: '0.75rem 2rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '1rem',
    border: '1px solid rgba(255,255,255,0.15)',
    transition: 'background 0.2s',
    display: 'inline-block',
  },
  divider: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(200,16,46,0.5), rgba(74,144,217,0.5), transparent)',
    margin: '3rem 0',
    borderRadius: '1px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginTop: '2rem',
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '12px',
    padding: '1.75rem',
    transition: 'border-color 0.2s, transform 0.2s',
  },
  cardIcon: {
    fontSize: '2rem',
    marginBottom: '0.75rem',
    display: 'block',
  },
  cardTitle: {
    color: '#ffffff',
    fontWeight: 700,
    fontSize: '1.1rem',
    margin: '0 0 0.5rem',
  },
  cardText: {
    color: '#9ba3b8',
    fontSize: '0.95rem',
    lineHeight: 1.6,
    margin: 0,
  },
  sectionLabel: {
    color: '#c8102e',
    fontWeight: 700,
    fontSize: '0.8rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  },
  sectionTitle: {
    color: '#ffffff',
    fontWeight: 800,
    fontSize: '1.75rem',
    margin: '0 0 1rem',
  },
}

const cards = [
  {
    icon: '🏒',
    title: "My Son's Hockey",
    text: 'Track game stats, goals, assists, and season highlights. Built with love from the bleachers.',
    link: '/hockey',
  },
  {
    icon: '👤',
    title: 'About Me',
    text: "Just a dad learning to code while waiting at the rink. Building this site one commit at a time.",
    link: '/about',
  },
  {
    icon: '💻',
    title: 'Learning Gatsby',
    text: 'Started from zero and making it work. React, static sites, and figuring it out as I go.',
    link: '/',
  },
]

const IndexPage = () => {
  return (
    <Layout pageTitle="Home">
      <style>{`
        @keyframes puckSpin {
          0% { transform: rotateY(0deg); }
          50% { transform: rotateY(180deg); }
          100% { transform: rotateY(360deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-anim { animation: fadeUp 0.6s ease both; }
        .hero-anim-delay { animation: fadeUp 0.6s ease 0.15s both; }
        .card-hover:hover {
          border-color: rgba(200,16,46,0.4) !important;
          transform: translateY(-3px);
        }
        .cta-primary:hover { background: #a50d25 !important; transform: scale(1.03); }
        .cta-secondary:hover { background: rgba(255,255,255,0.12) !important; }
      `}</style>

      {/* Hero */}
      <div style={styles.hero} className="hero-anim">
        <span style={styles.puck}>🏒</span>
        <h2 style={styles.heroTitle}>
          Hey, I'm <span style={styles.heroAccent}>Justin Thomas</span>
        </h2>
        <p style={styles.heroSub}>
          Dad. Hockey fan. Web dev in training. Just figuring it out. 😎
        </p>
        <div style={styles.ctaRow} className="hero-anim-delay">
          <Link to="/hockey" style={styles.ctaPrimary} className="cta-primary">
            🏒 See Hockey Stats
          </Link>
          <Link to="/about" style={styles.ctaSecondary} className="cta-secondary">
            About Me
          </Link>
        </div>
      </div>

      <div style={styles.divider} />

      {/* Cards */}
      <div>
        <p style={styles.sectionLabel}>What's here</p>
        <h2 style={styles.sectionTitle}>Explore the Site</h2>
        <div style={styles.cardGrid}>
          {cards.map(card => (
            <Link
              key={card.title}
              to={card.link}
              style={{ ...styles.card, textDecoration: 'none' }}
              className="card-hover"
            >
              <span style={styles.cardIcon}>{card.icon}</span>
              <h3 style={styles.cardTitle}>{card.title}</h3>
              <p style={styles.cardText}>{card.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  )
}

export default IndexPage

export const Head = () => <title>Justin Thomas | Home</title>
