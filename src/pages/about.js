import * as React from 'react'
import Layout from '../components/layout'

const s = {
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.09)',
    borderRadius: '14px',
    padding: '2rem',
    marginBottom: '1.5rem',
  },
  cardTitle: {
    color: '#ffffff',
    fontWeight: 700,
    fontSize: '1.1rem',
    margin: '0 0 0.75rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  p: {
    color: '#9ba3b8',
    lineHeight: 1.7,
    margin: '0 0 0.75rem',
    fontSize: '1rem',
  },
  highlight: {
    color: '#c8102e',
    fontWeight: 600,
  },
  divider: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(200,16,46,0.4), rgba(74,144,217,0.4), transparent)',
    margin: '2rem 0',
    borderRadius: '1px',
  },
  tagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginTop: '0.5rem',
  },
  tag: {
    background: 'rgba(74,144,217,0.15)',
    color: '#60a5fa',
    border: '1px solid rgba(74,144,217,0.25)',
    borderRadius: '999px',
    padding: '0.25rem 0.75rem',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
}

const AboutPage = () => {
  return (
    <Layout pageTitle="About Me">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.5s ease both; }
        .fade-up-2 { animation: fadeUp 0.5s ease 0.1s both; }
        .fade-up-3 { animation: fadeUp 0.5s ease 0.2s both; }
      `}</style>

      <div style={s.card} className="fade-up">
        <h2 style={s.cardTitle}>👋 Hey there</h2>
        <p style={s.p}>
          I'm <span style={s.highlight}>Justin Thomas</span> — proud creator of this site, which I built while following the Gatsby tutorial and winging the rest.
        </p>
        <p style={s.p}>
          By day I'm figuring out life. By night (or during hockey practice), I'm learning to code.
        </p>
      </div>

      <div style={s.card} className="fade-up-2">
        <h2 style={s.cardTitle}>🏒 The Hockey Dad Life</h2>
        <p style={s.p}>
          My son plays hockey and I spend a solid chunk of my weeknights and weekends at the rink. It's cold, it's loud, and it's the best.
        </p>
        <p style={s.p}>
          I built the <span style={s.highlight}>Hockey Stats</span> page on this site so I can track his season right here instead of in a spreadsheet.
        </p>
      </div>

      <div style={s.divider} />

      <div style={s.card} className="fade-up-3">
        <h2 style={s.cardTitle}>💻 What I'm Learning</h2>
        <p style={s.p}>
          Started from zero and building up. Current stack:
        </p>
        <div style={s.tagRow}>
          {['React', 'Gatsby', 'JavaScript', 'HTML & CSS', 'Git', 'VS Code'].map(t => (
            <span key={t} style={s.tag}>{t}</span>
          ))}
        </div>
      </div>
    </Layout>
  )
}

export default AboutPage

export const Head = () => <title>About Me | JT</title>
