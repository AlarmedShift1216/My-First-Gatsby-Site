import * as React from 'react'
import Layout from '../components/layout'

/* ---- Styles ---- */
const s = {
  statGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
    gap: '1rem',
    marginBottom: '2.5rem',
  },
  statBox: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    padding: '1.25rem 1rem',
    textAlign: 'center',
  },
  statNum: {
    color: '#c8102e',
    fontSize: '2.5rem',
    fontWeight: 900,
    lineHeight: 1,
    display: 'block',
  },
  statLabel: {
    color: '#9ba3b8',
    fontSize: '0.8rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginTop: '0.4rem',
    display: 'block',
  },
  sectionTitle: {
    color: '#ffffff',
    fontWeight: 800,
    fontSize: '1.4rem',
    margin: '2rem 0 1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.95rem',
  },
  th: {
    background: 'rgba(200,16,46,0.15)',
    color: '#c8102e',
    fontWeight: 700,
    padding: '0.75rem 1rem',
    textAlign: 'left',
    fontSize: '0.8rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    borderBottom: '1px solid rgba(200,16,46,0.3)',
  },
  td: {
    padding: '0.75rem 1rem',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    color: '#e8eaf0',
  },
  trHover: {
    transition: 'background 0.15s',
  },
  addForm: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    padding: '1.5rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '0.75rem',
    alignItems: 'end',
    marginBottom: '2rem',
  },
  label: {
    display: 'block',
    color: '#9ba3b8',
    fontSize: '0.78rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '0.3rem',
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '6px',
    color: '#ffffff',
    padding: '0.6rem 0.75rem',
    fontSize: '0.95rem',
    outline: 'none',
    boxSizing: 'border-box',
  },
  addBtn: {
    background: '#c8102e',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '0.65rem 1.25rem',
    fontWeight: 700,
    fontSize: '0.95rem',
    cursor: 'pointer',
    letterSpacing: '0.05em',
    whiteSpace: 'nowrap',
    transition: 'background 0.2s',
  },
  deleteBtn: {
    background: 'transparent',
    border: 'none',
    color: '#9ba3b8',
    cursor: 'pointer',
    fontSize: '1rem',
    padding: '0 0.25rem',
    transition: 'color 0.15s',
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(200,16,46,0.2)',
    color: '#e87a8a',
    borderRadius: '999px',
    padding: '0.15rem 0.6rem',
    fontSize: '0.75rem',
    fontWeight: 700,
    marginLeft: '0.5rem',
  },
  resultTag: {
    win: {
      color: '#4ade80',
      fontWeight: 700,
    },
    loss: {
      color: '#f87171',
      fontWeight: 700,
    },
    tie: {
      color: '#facc15',
      fontWeight: 700,
    },
  },
  divider: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(200,16,46,0.4), rgba(74,144,217,0.4), transparent)',
    margin: '2rem 0',
    borderRadius: '1px',
  },
  playerInfo: {
    background: 'linear-gradient(135deg, rgba(200,16,46,0.1), rgba(74,144,217,0.08))',
    border: '1px solid rgba(200,16,46,0.2)',
    borderRadius: '16px',
    padding: '1.5rem 2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  jersey: {
    background: '#c8102e',
    color: '#fff',
    fontWeight: 900,
    fontSize: '2rem',
    width: '64px',
    height: '64px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    letterSpacing: '-0.05em',
  },
  playerName: {
    color: '#ffffff',
    fontWeight: 800,
    fontSize: '1.5rem',
    margin: 0,
  },
  playerMeta: {
    color: '#9ba3b8',
    fontSize: '0.9rem',
    margin: '0.25rem 0 0',
  },
}

const INITIAL_GAMES = [
  { id: 1, date: '2025-10-05', opponent: 'Red Wings', goalsFor: 4, goalsAgainst: 2, playerGoals: 1, playerAssists: 2, notes: 'Great game to start the season!' },
  { id: 2, date: '2025-10-12', opponent: 'Blackhawks', goalsFor: 1, goalsAgainst: 3, playerGoals: 0, playerAssists: 1, notes: 'Tough loss, kept his head up' },
  { id: 3, date: '2025-10-19', opponent: 'Sharks', goalsFor: 5, goalsAgainst: 5, playerGoals: 2, playerAssists: 0, notes: 'Wild game! Two goals in the third period' },
  { id: 4, date: '2025-10-26', opponent: 'Blues', goalsFor: 3, goalsAgainst: 1, playerGoals: 1, playerAssists: 1, notes: 'Solid defensive effort by the whole team' },
]

const EMPTY_FORM = {
  date: '',
  opponent: '',
  goalsFor: '',
  goalsAgainst: '',
  playerGoals: '',
  playerAssists: '',
  notes: '',
}

function getResult(gf, ga) {
  if (gf > ga) return 'W'
  if (gf < ga) return 'L'
  return 'T'
}

function calcRecord(games) {
  return games.reduce(
    (acc, g) => {
      const r = getResult(g.goalsFor, g.goalsAgainst)
      if (r === 'W') acc.w++
      else if (r === 'L') acc.l++
      else acc.t++
      return acc
    },
    { w: 0, l: 0, t: 0 }
  )
}

const HockeyPage = () => {
  const [games, setGames] = React.useState(INITIAL_GAMES)
  const [form, setForm] = React.useState(EMPTY_FORM)
  const [nextId, setNextId] = React.useState(INITIAL_GAMES.length + 1)
  const [hoveredRow, setHoveredRow] = React.useState(null)

  const totalGoals = games.reduce((s, g) => s + Number(g.playerGoals), 0)
  const totalAssists = games.reduce((s, g) => s + Number(g.playerAssists), 0)
  const totalPoints = totalGoals + totalAssists
  const record = calcRecord(games)

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleAdd = () => {
    if (!form.date || !form.opponent) return
    const newGame = {
      id: nextId,
      date: form.date,
      opponent: form.opponent,
      goalsFor: Number(form.goalsFor) || 0,
      goalsAgainst: Number(form.goalsAgainst) || 0,
      playerGoals: Number(form.playerGoals) || 0,
      playerAssists: Number(form.playerAssists) || 0,
      notes: form.notes || '',
    }
    setGames(g => [...g, newGame])
    setNextId(n => n + 1)
    setForm(EMPTY_FORM)
  }

  const handleDelete = id => {
    setGames(g => g.filter(x => x.id !== id))
  }

  const resultStyle = r => s.resultTag[r === 'W' ? 'win' : r === 'L' ? 'loss' : 'tie']

  return (
    <Layout pageTitle="Hockey Stats">
      <style>{`
        .add-btn:hover { background: #a50d25 !important; }
        .del-btn:hover { color: #f87171 !important; }
        .game-row:hover td { background: rgba(255,255,255,0.03); }
        .stat-box-hover:hover { border-color: rgba(200,16,46,0.4) !important; transform: translateY(-2px); }
        .stat-box-hover { transition: border-color 0.2s, transform 0.2s; }
        input:focus { border-color: rgba(200,16,46,0.5) !important; box-shadow: 0 0 0 2px rgba(200,16,46,0.15); }
        input::placeholder { color: #4a5268; }
        @keyframes fadeIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.4s ease both; }
      `}</style>

      {/* Player Card */}
      <div style={s.playerInfo} className="fade-in">
        <div style={s.jersey}>#11</div>
        <div>
          <p style={s.playerName}>Thomas Jr. <span style={{ fontSize: '1rem', opacity: 0.6 }}>⚡</span></p>
          <p style={s.playerMeta}>Forward · Peewee Division · 2025–26 Season</p>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <p style={{ ...s.playerMeta, color: '#4ade80', fontWeight: 700, fontSize: '1.1rem', margin: 0 }}>
            {record.w}–{record.l}–{record.t}
          </p>
          <p style={{ ...s.playerMeta, margin: '0.2rem 0 0' }}>Season Record</p>
        </div>
      </div>

      {/* Stat Boxes */}
      <div style={s.statGrid}>
        {[
          { num: games.length, label: 'Games Played' },
          { num: totalGoals, label: 'Goals' },
          { num: totalAssists, label: 'Assists' },
          { num: totalPoints, label: 'Points' },
          { num: record.w, label: 'Wins' },
          { num: (totalPoints / Math.max(games.length, 1)).toFixed(1), label: 'Pts / Game' },
        ].map(stat => (
          <div key={stat.label} style={s.statBox} className="stat-box-hover">
            <span style={s.statNum}>{stat.num}</span>
            <span style={s.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>

      <div style={s.divider} />

      {/* Add Game Form */}
      <h2 style={s.sectionTitle}>📋 Log a Game</h2>
      <div style={s.addForm}>
        <div>
          <label style={s.label}>Date</label>
          <input
            style={s.input}
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={s.label}>Opponent</label>
          <input
            style={s.input}
            type="text"
            name="opponent"
            placeholder="e.g. Red Wings"
            value={form.opponent}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={s.label}>Us</label>
          <input
            style={s.input}
            type="number"
            name="goalsFor"
            placeholder="0"
            min="0"
            value={form.goalsFor}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={s.label}>Them</label>
          <input
            style={s.input}
            type="number"
            name="goalsAgainst"
            placeholder="0"
            min="0"
            value={form.goalsAgainst}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={s.label}>His Goals</label>
          <input
            style={s.input}
            type="number"
            name="playerGoals"
            placeholder="0"
            min="0"
            value={form.playerGoals}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={s.label}>His Assists</label>
          <input
            style={s.input}
            type="number"
            name="playerAssists"
            placeholder="0"
            min="0"
            value={form.playerAssists}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={s.label}>Notes</label>
          <input
            style={s.input}
            type="text"
            name="notes"
            placeholder="Optional notes..."
            value={form.notes}
            onChange={handleChange}
          />
        </div>
        <div>
          <button
            style={s.addBtn}
            className="add-btn"
            onClick={handleAdd}
          >
            + Add Game
          </button>
        </div>
      </div>

      {/* Games Table */}
      <h2 style={s.sectionTitle}>
        🏒 Game Log
        <span style={s.badge}>{games.length} games</span>
      </h2>
      <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <table style={s.table}>
          <thead>
            <tr>
              {['Date', 'Opponent', 'Score', 'Result', 'G', 'A', 'PTS', 'Notes', ''].map(h => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...games].reverse().map(g => {
              const result = getResult(g.goalsFor, g.goalsAgainst)
              return (
                <tr
                  key={g.id}
                  className="game-row"
                  onMouseEnter={() => setHoveredRow(g.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <td style={s.td}>{g.date}</td>
                  <td style={{ ...s.td, fontWeight: 600, color: '#fff' }}>{g.opponent}</td>
                  <td style={s.td}>{g.goalsFor}–{g.goalsAgainst}</td>
                  <td style={{ ...s.td, ...resultStyle(result) }}>{result === 'W' ? '✓ Win' : result === 'L' ? '✗ Loss' : '~ Tie'}</td>
                  <td style={{ ...s.td, fontWeight: 700, color: g.playerGoals > 0 ? '#4ade80' : '#9ba3b8' }}>{g.playerGoals}</td>
                  <td style={{ ...s.td, fontWeight: 600, color: g.playerAssists > 0 ? '#60a5fa' : '#9ba3b8' }}>{g.playerAssists}</td>
                  <td style={{ ...s.td, fontWeight: 800, color: '#ffffff' }}>{Number(g.playerGoals) + Number(g.playerAssists)}</td>
                  <td style={{ ...s.td, color: '#9ba3b8', fontSize: '0.85rem', maxWidth: '180px' }}>{g.notes}</td>
                  <td style={s.td}>
                    <button
                      style={s.deleteBtn}
                      className="del-btn"
                      onClick={() => handleDelete(g.id)}
                      title="Remove game"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              )
            })}
            {games.length === 0 && (
              <tr>
                <td colSpan={9} style={{ ...s.td, textAlign: 'center', color: '#4a5268', padding: '2rem' }}>
                  No games logged yet. Add your first game above! 🏒
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={s.divider} />

      <p style={{ color: '#4a5268', fontSize: '0.85rem', textAlign: 'center' }}>
        Built by Dad while waiting at practice 🏟️ · Stats reset on page refresh (no backend yet!)
      </p>
    </Layout>
  )
}

export default HockeyPage

export const Head = () => <title>Hockey Stats | JT</title>
