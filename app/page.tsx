'use client'
import { useState, useEffect, useCallback } from 'react'

const THEMES = ['anime', 'cyber', 'neon', 'kawaii'] as const
type Theme = typeof THEMES[number]

const THEME_ICONS: Record<Theme, string> = {
  anime:  '⚔',
  cyber:  '⚡',
  neon:   '◆',
  kawaii: '✦',
}

const DEFAULTS = {
  name:     'Your Name',
  initials: 'YN',
  roles:    'Full-Stack Developer, Open Source Contributor, Creative Coder',
  tags:     'React, TypeScript, Node.js, Open Source',
  github:   'https://github.com/yourname',
  twitter:  'https://twitter.com/yourname',
  linkedin: '',
  discord:  '',
}

export default function Home() {
  const [theme,    setTheme]    = useState<Theme>('anime')
  const [form,     setForm]     = useState(DEFAULTS)
  const [applied,  setApplied]  = useState(DEFAULTS)
  const [cardUrl,  setCardUrl]  = useState('')
  const [copied,   setCopied]   = useState(false)
  const [imgKey,   setImgKey]   = useState(0)

  // Build the card API URL
  const buildUrl = useCallback((f: typeof DEFAULTS, t: Theme) => {
    const base = typeof window !== 'undefined' ? window.location.origin : ''
    const role = f.roles.split(',')[0]?.trim() || 'Developer'
    const tags = f.tags.split(',').map(s => s.trim()).filter(Boolean).join(',')
    const params = new URLSearchParams({
      theme:    t,
      name:     f.name,
      initials: f.initials,
      role,
      tags,
      ...(f.github   && { github:   f.github }),
      ...(f.twitter  && { twitter:  f.twitter }),
      ...(f.linkedin && { linkedin: f.linkedin }),
      ...(f.discord  && { discord:  f.discord }),
    })
    return `${base}/api/card?${params.toString()}`
  }, [])

  useEffect(() => {
    setCardUrl(buildUrl(applied, theme))
    setImgKey(k => k + 1)
  }, [applied, theme, buildUrl])

  function apply() {
    setApplied({ ...form })
  }

  async function copyMarkdown() {
    const md = `![${applied.name}'s GitHub Card](${cardUrl})`
    await navigator.clipboard.writeText(md)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const field = (k: keyof typeof DEFAULTS, label: string, placeholder?: string) => (
    <div style={styles.fieldRow}>
      <label style={styles.label}>{label}</label>
      <input
        style={k === 'initials' ? { ...styles.input, width: 100 } : styles.input}
        value={form[k]}
        placeholder={placeholder || label}
        onChange={e => setForm(prev => ({ ...prev, [k]: e.target.value }))}
      />
    </div>
  )

  return (
    <main style={styles.page}>
     {/* Top Bar */}
<div style={styles.topBar}>
  <div>
    <h1 style={styles.h1}>GitHub Card Generator</h1>
    <p style={styles.sub}>Embed a beautiful card in your GitHub README</p>
  </div>

  <a
    href="https://github.com/YOUR_USERNAME/YOUR_REPO"
    target="_blank"
    rel="noopener noreferrer"
    style={styles.repoBtn}
  >
    ★ GitHub Repo
  </a>
</div>
      {/* Preview */}
      <div style={styles.previewWrap}>
        {cardUrl && (
          <img
            key={imgKey}
            src={cardUrl}
            alt="Card preview"
            style={styles.previewImg}
          />
        )}
      </div>

      {/* Theme selector */}
      <div style={styles.themeRow}>
        {THEMES.map(t => (
          <button
            key={t}
            style={{ ...styles.themeBtn, ...(theme === t ? styles.themeBtnActive : {}) }}
            onClick={() => setTheme(t)}
          >
            {THEME_ICONS[t]} {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Customize panel */}
      <div style={styles.panel}>
        <h2 style={styles.panelTitle}>⚙ CUSTOMIZE</h2>
        <div style={styles.form}>
          {field('name',     'NAME')}
          {field('initials', 'INITIALS')}
          {field('roles',    'ROLES')}
          {field('tags',     'TAGS')}
          {field('github',   'GITHUB')}
          {field('twitter',  'TWITTER')}
          {field('linkedin', 'LINKEDIN')}
          {field('discord',  'DISCORD')}
        </div>
        <button style={styles.applyBtn} onClick={apply}>Apply Changes</button>
      </div>

      {/* README code */}
      <div style={styles.codePanel}>
        <h3 style={styles.codeTitle}>README Markdown</h3>
        <div style={styles.codeWrap}>
          <code style={styles.code}>
            {`![${applied.name}'s GitHub Card](${cardUrl})`}
          </code>
          <button style={styles.copyBtn} onClick={copyMarkdown}>
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
        <p style={styles.hint}>
          Paste this into your <code>README.md</code>. The card is a live SVG served from your Vercel deployment.
        </p>
      </div>

      {/* API reference */}
      <div style={styles.codePanel}>
        <h3 style={styles.codeTitle}>API Reference</h3>
        <div style={styles.apiTable}>
          {[
            ['theme',    'anime | cyber | neon | kawaii', 'anime'],
            ['name',     'Your display name',             'Your Name'],
            ['initials', '1-2 letter monogram',           'auto from name'],
            ['role',     'Your title/role',               'Open Source Contributor'],
            ['tags',     'Comma-separated skills',        'React,TypeScript'],
            ['github',   'GitHub profile URL',            ''],
            ['twitter',  'Twitter/X profile URL',         ''],
            ['linkedin', 'LinkedIn profile URL',          ''],
            ['discord',  'Discord username',              ''],
          ].map(([param, desc, def]) => (
            <div key={param} style={styles.apiRow}>
              <code style={styles.apiParam}>{param}</code>
              <span style={styles.apiDesc}>{desc}</span>
              {def && <span style={styles.apiDef}>default: {def}</span>}
            </div>
          ))}
        </div>
      </div>
{/* Footer */}
<footer style={styles.footer}>
  <div style={styles.footerGlow} />

  <h2 style={styles.footerTitle}>
    ⭐ Enjoying the project?
  </h2>

  <p style={styles.footerText}>
    If this generator helped you build a beautiful README,
    consider giving the repository a star on GitHub.
    It helps the project grow and motivates future updates.
  </p>

  <a
    href="https://github.com/YOUR_USERNAME/YOUR_REPO"
    target="_blank"
    rel="noopener noreferrer"
    style={styles.starBtn}
  >
    ★ Star the Project
  </a>

  <div style={styles.comingSoon}>
    <div style={styles.comingBadge}>COMING SOON</div>

    <p style={styles.comingText}>
      More animated themes, elite cyber designs,
      glassmorphism cards, advanced customization,
      particles, holographic effects, and many more styles.
    </p>
  </div>

  <div style={styles.socials}>
    <a
      href="https://github.com/Ghada-Ch"
      target="_blank"
      rel="noopener noreferrer"
      style={styles.socialBtn}
    >
      GitHub
    </a>

    <a
      href="https://linkedin.com/in/ghada-chouichi"
      target="_blank"
      rel="noopener noreferrer"
      style={styles.socialBtn}
    >
      LinkedIn
    </a>
  </div>

  <p style={styles.footerBottom}>
    Built with ❤ for developers & creators
    
  </p>
  <p style={styles.footerBottom}>Copyright &copy; 2026 Ghada</p>
</footer>
      
    </main>
  )
}

function Step({ n, text }: { n: number; text: string }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 10 }}>
      <div style={{
        width: 26, height: 26, borderRadius: '50%',
        background: '#4f46e5', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 700, flexShrink: 0
      }}>{n}</div>
      <span style={{ color: '#c8d4e8', fontSize: 14, paddingTop: 4 }}>{text}</span>
    </div>
  )
}

// ── Styles ──────────────────────────────────────────────────────────────────
const styles: Record<string, React.CSSProperties> = {
  page: {
    background: '#0d0f1a',
    minHeight: '100vh',
    padding: '32px 24px 80px',
    maxWidth: 820,
    margin: '0 auto',
    color: '#e0e8f4',
    fontFamily: "'Segoe UI', Arial, sans-serif",
  },
  h1: {
    fontSize: 28, fontWeight: 800, color: '#f0f4ff',
    letterSpacing: -0.5, marginBottom: 6,
  },
  sub: {
    fontSize: 15, color: '#7a90b0', marginBottom: 28,
  },
  previewWrap: {
    background: '#05000e',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    border: '1px solid rgba(80,80,160,0.25)',
    overflow: 'hidden',
  },
  previewImg: {
    width: '100%',
    height: 'auto',
    borderRadius: 10,
    display: 'block',
  },
  themeRow: {
    display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap',
  },
  themeBtn: {
    padding: '9px 22px',
    borderRadius: 50,
    border: '1.5px solid rgba(120,120,255,0.35)',
    background: 'rgba(30,20,60,0.6)',
    color: '#a0b0d0',
    fontSize: 14, fontWeight: 700, letterSpacing: 1,
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  themeBtnActive: {
    background: '#22c55e',
    borderColor: '#22c55e',
    color: '#000',
    boxShadow: '0 0 14px rgba(34,197,94,0.5)',
  },
  panel: {
    background: '#161b2e',
    borderRadius: 12,
    padding: '24px 24px 20px',
    marginBottom: 24,
    border: '1px solid rgba(80,80,160,0.2)',
  },
  panelTitle: {
    fontSize: 14, fontWeight: 700, color: '#a0b4d0',
    letterSpacing: 1.5, marginBottom: 20,
    textTransform: 'uppercase',
  },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  fieldRow: {
    display: 'flex', alignItems: 'center', gap: 16,
  },
  label: {
    width: 80, fontSize: 12, fontWeight: 700,
    color: '#6a80a0', letterSpacing: 1.2, flexShrink: 0,
    textTransform: 'uppercase',
  },
  input: {
    flex: 1, padding: '9px 14px',
    background: '#1e2540',
    border: '1px solid rgba(80,100,160,0.3)',
    borderRadius: 8,
    color: '#e0e8f4', fontSize: 14,
    outline: 'none',
  },
  applyBtn: {
    marginTop: 20,
    padding: '10px 26px',
    background: '#4f46e5',
    border: 'none', borderRadius: 8,
    color: '#fff', fontSize: 14, fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(79,70,229,0.4)',
  },
  codePanel: {
    background: '#161b2e',
    borderRadius: 12,
    padding: '20px 24px',
    marginBottom: 20,
    border: '1px solid rgba(80,80,160,0.2)',
  },
  codeTitle: {
    fontSize: 14, fontWeight: 700, color: '#a0b4d0',
    letterSpacing: 1, marginBottom: 14,
    textTransform: 'uppercase',
  },
  codeWrap: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: '#0d1022', borderRadius: 8,
    padding: '10px 14px',
    marginBottom: 10,
    border: '1px solid rgba(60,70,120,0.3)',
  },
  code: {
    flex: 1, fontSize: 12, color: '#88bbff',
    fontFamily: "'Courier New', monospace",
    wordBreak: 'break-all',
  },
  copyBtn: {
    padding: '6px 14px', flexShrink: 0,
    background: '#4f46e5', border: 'none',
    borderRadius: 6, color: '#fff',
    fontSize: 12, fontWeight: 600, cursor: 'pointer',
  },
  hint: { fontSize: 13, color: '#6080a0' },
  apiTable: { display: 'flex', flexDirection: 'column', gap: 8 },
  apiRow: {
    display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
    padding: '8px 12px', background: '#0d1022', borderRadius: 6,
  },
  apiParam: {
    color: '#88bbff', fontFamily: 'monospace',
    fontSize: 13, fontWeight: 700, minWidth: 80,
  },
  apiDesc: { color: '#a0b8d0', fontSize: 13, flex: 1 },
  apiDef: {
    color: '#607090', fontSize: 12,
    fontFamily: 'monospace',
  },
  steps: { marginBottom: 16 },
  topBar: {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: 20,
  marginBottom: 28,
  flexWrap: 'wrap',
},

repoBtn: {
  padding: '10px 18px',
  borderRadius: 12,
  background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
  color: '#fff',
  textDecoration: 'none',
  fontWeight: 700,
  fontSize: 14,
  border: '1px solid rgba(255,255,255,0.08)',
  boxShadow: '0 6px 20px rgba(99,102,241,0.35)',
  transition: '0.2s ease',
  whiteSpace: 'nowrap',
},

footer: {
  position: 'relative',
  marginTop: 40,
  padding: '48px 28px',
  borderRadius: 20,
  overflow: 'hidden',
  background:
    'linear-gradient(180deg, rgba(20,24,45,0.95), rgba(10,12,25,0.98))',
  border: '1px solid rgba(120,120,255,0.12)',
  textAlign: 'center',
},

footerGlow: {
  position: 'absolute',
  inset: -120,
  background:
    'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
  pointerEvents: 'none',
},

footerTitle: {
  position: 'relative',
  fontSize: 28,
  fontWeight: 800,
  marginBottom: 14,
  color: '#f5f7ff',
},

footerText: {
  position: 'relative',
  maxWidth: 620,
  margin: '0 auto 24px',
  color: '#94a3b8',
  lineHeight: 1.7,
  fontSize: 15,
},

starBtn: {
  position: 'relative',
  display: 'inline-block',
  padding: '14px 28px',
  borderRadius: 14,
  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
  color: '#fff',
  textDecoration: 'none',
  fontWeight: 800,
  fontSize: 15,
  boxShadow: '0 10px 30px rgba(34,197,94,0.35)',
  marginBottom: 30,
},

comingSoon: {
  position: 'relative',
  margin: '0 auto 28px',
  maxWidth: 650,
  padding: '22px',
  borderRadius: 16,
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.06)',
},

comingBadge: {
  display: 'inline-block',
  padding: '6px 12px',
  borderRadius: 999,
  background: 'rgba(99,102,241,0.15)',
  color: '#a5b4fc',
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: 1.5,
  marginBottom: 14,
},

comingText: {
  color: '#b8c4d9',
  fontSize: 14,
  lineHeight: 1.7,
},

socials: {
  display: 'flex',
  justifyContent: 'center',
  gap: 14,
  flexWrap: 'wrap',
  marginBottom: 20,
},

socialBtn: {
  padding: '10px 18px',
  borderRadius: 12,
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#dbeafe',
  textDecoration: 'none',
  fontWeight: 700,
  fontSize: 14,
},

footerBottom: {
  color: '#64748b',
  fontSize: 13,
  position: 'relative',
},
}
