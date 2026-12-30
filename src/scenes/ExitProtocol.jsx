import { useState } from 'react'
import { profile } from '../data/profile'
import { useArchive } from '../context/ArchiveContext'

export function ExitProtocol() {
  const { goTo } = useArchive()
  const [copied, setCopied] = useState(false)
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
    <div className="exit-poster interactive">
      <div>
        <p className="scene-eyebrow" style={{ color: '#F05A3C' }}>
          07 // Exit Protocol
        </p>
        <h2 className="exit-mega">
          End of
          <br />
          <span style={{ color: 'var(--ultramarine)' }}>Archive</span>
        </h2>
        <p style={{ fontSize: '0.94rem', color: 'var(--ink-soft)', lineHeight: 1.55, margin: '14px 0 0', maxWidth: 380 }}>
          Thanks for walking through the rooms. Reach out directly through any link below — or type
          a command.
        </p>
      </div>

      <div className="exit-links-col">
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
          {profile.email}
        </a>
        <div style={{ display: 'flex', gap: 20, marginTop: 4 }}>
          <button type="button" className="type-link" onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy Email'}
          </button>
          <button type="button" className="type-link" onClick={() => goTo('hall')}>
            ↑ Return to Hall
          </button>
        </div>
      </div>

      <form onSubmit={run}>
        <div className="exit-cli-row">
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--vermilion)' }}>
            $
          </span>
          <input
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            placeholder="mail, github, linkedin, instagram..."
            aria-label="Exhibition exit command"
          />
          <button type="submit" className="type-link">
            Run →
          </button>
        </div>
        <p className="exit-cli-output">{output}</p>
      </form>
    </div>
  )
}
