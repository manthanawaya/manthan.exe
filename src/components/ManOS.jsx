import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { featuredProjects } from '../data/projects'
import { skillCategories } from '../data/skills'

const DIRS = [
  { id: 'profile', label: 'USER_PROFILE', color: '#3155E7' },
  { id: 'education', label: 'EDUCATION', color: '#F05A3C' },
  { id: 'skills', label: 'SKILLS', color: '#D4E548' },
  { id: 'projects', label: 'PROJECTS', color: '#E78AB6' },
  { id: 'interests', label: 'INTERESTS', color: '#202126' },
  { id: 'terminal', label: 'TERMINAL', color: '#3155E7' },
]

// Honest proficiency grouping — never exaggerates skill levels
const HONEST_SKILL_NOTES = {
  python: 'Used in projects',
  javascript: 'Used in projects',
  java: 'Used in projects',
  react: 'Used in projects',
  vite: 'Used in projects',
  html: 'Used in projects',
  css: 'Used in projects',
  nextjs: 'Team project',
  sqlite: 'Used in projects',
  jdbc: 'Used in projects',
  numpy: 'Used in projects',
  mediapipe: 'Used in projects',
  firebase: 'Team project',
  'vercel-ai': 'Team project',
  git: 'Practiced',
  github: 'Practiced',
  cpp: 'Learning',
  pandas: 'Learning',
  flask: 'Learning',
}

export function ManOS({ active }) {
  const [booted, setBooted] = useState(false)
  const [dir, setDir] = useState('profile')
  const [cmd, setCmd] = useState('')
  const [termLog, setTermLog] = useState(['MAN.OS v1.0 — ready.', 'Type: whoami, edu, skills, projects, reboot'])
  const [clock, setClock] = useState('00:26')

  useEffect(() => {
    if (!active) return undefined
    const t = setTimeout(() => setBooted(true), 900)
    return () => clearTimeout(t)
  }, [active])

  useEffect(() => {
    const update = () => {
      const d = new Date()
      setClock(
        `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`,
      )
    }
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [])

  const runCmd = (e) => {
    e.preventDefault()
    const c = cmd.trim().toLowerCase()
    if (!c) return
    if (c === 'whoami') setTermLog((l) => [...l, `> ${cmd}`, `${profile.name} (${profile.location})`])
    else if (c === 'edu') setTermLog((l) => [...l, `> ${cmd}`, `${profile.education.degree} @ ${profile.education.institution}`])
    else if (c === 'skills') setTermLog((l) => [...l, `> ${cmd}`, 'Python, Java, JS, React, Next.js, SQLite, MediaPipe, C++ (learning)'])
    else if (c === 'projects') setTermLog((l) => [...l, `> ${cmd}`, featuredProjects.map((p) => p.name).join(' · ')])
    else if (c === 'reboot') {
      setBooted(false)
      setTimeout(() => setBooted(true), 850)
    } else setTermLog((l) => [...l, `> ${cmd}`, 'Commands: whoami, edu, skills, projects, reboot'])
    setCmd('')
  }

  return (
    <div className="manos-screen" onPointerDown={(e) => e.stopPropagation()}>
      {!booted ? (
        <div className="manos-boot">
          <div>
            <div style={{ color: '#D4E548', fontSize: 13, fontWeight: 700 }}>MAN.OS // v1.0</div>
            <div style={{ fontSize: 11, marginTop: 12, opacity: 0.85, lineHeight: 1.8 }}>
              &gt; Checking archive volume... OK
              <br />
              &gt; Mounting /USER_PROFILE... OK
              <br />
              &gt; Indexing /PROJECTS (6 builds)... OK
              <br />
              &gt; Loading desktop environment...
            </div>
          </div>
          <div style={{ fontSize: 10, color: '#E78AB6' }}>PRESS SKIP OR WAIT</div>
        </div>
      ) : (
        <>
          <div className="manos-topbar">
            <span>MAN.OS — /ROOT/{dir.toUpperCase()}</span>
            <span>{clock}</span>
          </div>

          <div className="manos-desktop">
            <div className="manos-icons">
              {DIRS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`manos-icon ${dir === d.id ? 'active' : ''}`}
                  onClick={() => setDir(d.id)}
                >
                  <span className="manos-icon-dot" style={{ background: d.color }} aria-hidden="true" />
                  <span>{d.label}</span>
                </button>
              ))}
            </div>

            <div className="manos-viewer" key={dir}>
              {dir === 'profile' && (
                <>
                  <h4>{profile.name}</h4>
                  <p className="mono" style={{ fontSize: 10, color: '#F05A3C', margin: '0 0 8px' }}>
                    {profile.location}
                  </p>
                  {profile.intro.map((line) => (
                    <p key={line} style={{ margin: '0 0 7px' }}>
                      {line}
                    </p>
                  ))}
                  <p className="mono" style={{ fontSize: 10, margin: '8px 0 0' }}>
                    <a href={profile.instagram} target="_blank" rel="noreferrer" style={{ color: '#3155E7' }}>
                      Instagram {profile.instagramHandle} ↗
                    </a>
                  </p>
                </>
              )}

              {dir === 'education' && (
                <>
                  <h4>Education</h4>
                  <p style={{ fontWeight: 700, margin: '8px 0 4px' }}>{profile.education.degree}</p>
                  <p style={{ margin: '0 0 10px' }}>{profile.education.institution}</p>
                  <p style={{ fontSize: 11.5, color: 'rgba(32,33,38,0.72)' }}>
                    Currently learning: {profile.currentlyLearning.join(' · ')}.
                  </p>
                </>
              )}

              {dir === 'skills' && (
                <>
                  <h4>Skills</h4>
                  <p style={{ fontSize: 10.5, color: '#3155E7', margin: '0 0 8px' }}>
                    Honest breakdown — no inflated percentages.
                  </p>
                  {skillCategories.map((cat) => (
                    <div key={cat.id} style={{ marginBottom: 8 }}>
                      <div className="mono" style={{ fontSize: 9.5, fontWeight: 700, color: '#F05A3C' }}>
                        {cat.name.toUpperCase()}
                      </div>
                      <div style={{ fontSize: 11, lineHeight: 1.55 }}>
                        {cat.items.map((item) => (
                          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(32,33,38,0.1)', padding: '2px 0' }}>
                            <span>{item.name}</span>
                            <span className="mono" style={{ fontSize: 9.5, color: 'rgba(32,33,38,0.6)' }}>
                              {HONEST_SKILL_NOTES[item.id] || 'Explored'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              )}

              {dir === 'projects' && (
                <>
                  <h4>Projects</h4>
                  {featuredProjects.map((p) => (
                    <div key={p.id} style={{ borderBottom: '1px solid rgba(32,33,38,0.14)', padding: '6px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                        <strong>{p.name}</strong>
                        <a href={p.github} target="_blank" rel="noreferrer" style={{ color: '#3155E7', fontSize: 10.5, fontFamily: 'monospace' }}>
                          GitHub ↗
                        </a>
                      </div>
                      <div style={{ fontSize: 11, color: 'rgba(32,33,38,0.72)' }}>{p.category}</div>
                    </div>
                  ))}
                </>
              )}

              {dir === 'interests' && (
                <>
                  <h4>Interests</h4>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 16, lineHeight: 1.65 }}>
                    {profile.interests.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {dir === 'terminal' && (
                <>
                  <h4>Terminal</h4>
                  <div className="mono" style={{ fontSize: 10.5, lineHeight: 1.55, maxHeight: 215, overflowY: 'auto' }}>
                    {termLog.map((line, i) => (
                      <div key={`${line}-${i}`}>{line}</div>
                    ))}
                  </div>
                  <form className="manos-cli" onSubmit={runCmd}>
                    <span className="mono" style={{ fontSize: 11, color: '#F05A3C' }}>
                      $
                    </span>
                    <input
                      value={cmd}
                      onChange={(e) => setCmd(e.target.value)}
                      placeholder="whoami, skills, reboot..."
                    />
                  </form>
                </>
              )}
            </div>
          </div>

          <div className="manos-taskbar">
            <span>MAN.OS · SYSTEM READY</span>
            <span>{profile.systemName}</span>
          </div>
        </>
      )}
    </div>
  )
}
