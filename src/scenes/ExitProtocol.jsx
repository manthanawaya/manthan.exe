import { useState } from 'react'
import { profile } from '../data/profile'
import { useArchive } from '../context/ArchiveContext'
import { KineticText } from '../components/KineticText'

export function ExitProtocol() {
  const { goTo } = useArchive()
  const [copied, setCopied] = useState(false)
  const [cliOpen, setCliOpen] = useState(false)
  const [cmd, setCmd] = useState('')
  const [output, setOutput] = useState('Commands: mail · github · linkedin · instagram · hall')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const run = (e) => {
    e.preventDefault()
    const c = cmd.trim().toLowerCase()
    if (!c) return
    if (c === 'mail' || c === 'email') setOutput(profile.email)
    else if (c === 'github') {
      setOutput(`Opening ${profile.github}`)
      window.open(profile.github, '_blank', 'noreferrer')
    } else if (c === 'linkedin') {
      setOutput(`Opening ${profile.linkedin}`)
      window.open(profile.linkedin, '_blank', 'noreferrer')
    } else if (c === 'instagram' || c === 'ig' || c === 'insta') {
      setOutput(`Opening Instagram ${profile.instagramHandle}`)
      window.open(profile.instagram, '_blank', 'noreferrer')
    } else if (c === 'hall' || c === 'home') goTo('hall')
    else if (c === 'clear') setOutput('Commands: mail · github · linkedin · instagram · hall')
    else setOutput(`Unknown: "${cmd}". Try mail, github, linkedin, instagram, hall.`)
    setCmd('')
  }

  return (
    <div className="placard-bar interactive" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
        <div className="placard-title-group">
          <span className="placard-num" style={{ color: '#F05A3C' }}>07</span>
          <div>
            <h2 className="placard-heading">
              <KineticText text="End of Archive" />
            </h2>
            <p className="placard-sub">Click the giant portal ring above, or connect directly.</p>
          </div>
        </div>

        <div className="placard-actions">
          <a href={profile.github} target="_blank" rel="noreferrer" className="type-link ultramarine">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="type-link">
            LinkedIn ↗
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" className="type-link vermilion">
            Instagram {profile.instagramHandle} ↗
          </a>
          <a href={`mailto:${profile.email}`} className="type-link">
            Email
          </a>
          <button type="button" className="type-link" onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy Email'}
          </button>
          <button type="button" className="type-link" onClick={() => setCliOpen((v) => !v)}>
            {cliOpen ? 'Hide CLI ×' : 'Terminal +'}
          </button>
        </div>
      </div>

      {cliOpen ? (
        <form onSubmit={run} style={{ borderTop: '1px solid var(--hairline)', paddingTop: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, maxWidth: 520 }}>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--vermilion)' }}>
              $
            </span>
            <input
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              placeholder="mail, github, linkedin, instagram, hall..."
              aria-label="Exhibition exit command"
              style={{
                flex: 1,
                background: 'transparent',
                border: 0,
                borderBottom: '1.5px solid var(--ink)',
                padding: '4px 0',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--ink)',
                outline: 'none',
              }}
            />
            <button type="submit" className="type-link">
              Run →
            </button>
          </div>
          <p className="exit-cli-output">{output}</p>
        </form>
      ) : null}
    </div>
  )
}
