// lib/svg/utils.ts
// Shared SVG/text utilities extracted from generateCard.ts

export function toInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('')
}

export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function trunc(s: string, max: number): string {
  return s.length > max ? s.slice(0, max - 1) + '\u2026' : s
}

// Deterministic "random" using seed
export function seededRand(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

export function userFromUrl(url: string): string {
  try {
    const u = new URL(url)
    return u.pathname.replace(/^\//, '').split('/')[0] || url
  } catch {
    return url
  }
}

export function generateStars(count: number): string {
  const rand = seededRand(42)
  const stars: string[] = []

  for (let i = 0; i < count; i++) {
    const x = rand() * 960
    const y = rand() * 274
    const r = rand() * 2.8 + 0.6
    const a = rand() * 0.65 + 0.2
    const t = rand()
    const delay = (rand() * 4).toFixed(2)
    const dur = (2 + rand() * 3).toFixed(2)

    const col =
      t > 0.82 ? '#df9fff' :
      t > 0.62 ? '#88ddff' :
      t > 0.40 ? '#d4b8ff' :
      '#ffffff'

    stars.push(`
      <circle
        class="star"
        cx="${x.toFixed(1)}"
        cy="${y.toFixed(1)}"
        r="${r.toFixed(1)}"
        fill="${col}"
        opacity="${a.toFixed(2)}"
        style="animation-duration:${dur}s; animation-delay:${delay}s;"
      />
    `)
  }

  return stars.join('\n  ')
}

export function generateStarsColored(count: number, c1: string, c2: string): string {
  const rand = seededRand(99)
  const stars: string[] = []
  for (let i = 0; i < count; i++) {
    const x = rand() * 960
    const y = rand() * 274
    const r = rand() * 1.3 + 0.2
    const a = rand() * 0.65 + 0.2
    const col = rand() > 0.55 ? c1 : rand() > 0.4 ? c2 : '#ffffff'
    stars.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${col}" opacity="${a.toFixed(2)}"/>`)
  }
  return stars.join('\n  ')
}

export function generateMatrixRain(cols: number): string {
  const rand = seededRand(77)

  const chars = [
    '0', '1', '\u30A2', '\u30A4', '\u30A6', '\u30A8', '\u30AA',
    '\u30AB', '\u30AD', '\u30AF', '\u30B1', '\u30B3',
    '\u30B5', '\u30B7', '\u30B9', '\u30BB', '\u30BD',
    '\u30BF', '\u30C1', '\u30C4', '\u30C6', '\u30C8',
    '\u30CA', '\u30CB', '\u30CC', '\u30CD', '\u30CE',
  ]

  const out: string[] = []

  for (let c = 0; c < cols; c++) {
    const x = 10 + c * 15.5

    const len = Math.floor(rand() * 14) + 8
    const speed = (rand() * 3 + 3).toFixed(2)
    const delay = (rand() * 5).toFixed(2)

    // whole column animation
    out.push(`
      <g transform="translate(0,-320)">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0,-320;0,320"
          dur="${speed}s"
          begin="-${delay}s"
          repeatCount="indefinite"
        />
    `)

    for (let r = 0; r < len; r++) {
      const y = r * 16
      const ch = chars[Math.floor(rand() * chars.length)]

      const bright = r === len - 1

      const opacity = bright
        ? '0.95'
        : (0.05 + ((r / len) * 0.4)).toFixed(2)

      const color = bright ? '#aaffee' : '#00cc66'

      const flickerDur = (rand() * 2 + 1).toFixed(2)

      out.push(`
        <text
          x="${x.toFixed(0)}"
          y="${y}"
          font-size="11"
          fill="${color}"
          opacity="${opacity}"
          font-family="monospace"
        >
          ${ch}

          <!-- flicker -->
          <animate
            attributeName="opacity"
            values="${opacity};${Number(opacity) * 0.3};${opacity}"
            dur="${flickerDur}s"
            repeatCount="indefinite"
          />

          <!-- random character switching -->
          <animate
            attributeName="textContent"
            dur="0.25s"
            repeatCount="indefinite"
            values="
              ア;イ;ウ;エ;オ;
              カ;キ;ク;ケ;コ;
              サ;シ;ス;セ;ソ;
              タ;チ;ツ;テ;ト;
              ナ;ニ;ヌ;ネ;ノ;
              0;1
            "
          />
        </text>
      `)
    }

    out.push(`</g>`)
  }

  return out.join('\n')
}

export function generateScanlines(): string {
  const lines: string[] = []
  for (let y = 3; y < 271; y += 4) {
    lines.push(`<line x1="3" y1="${y}" x2="957" y2="${y}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>`)
  }
  return lines.join('\n  ')
}

export function generateNeonGrid(): string {
  const lines: string[] = []
  for (let x = 0; x < 960; x += 60) {
    lines.push(`<line x1="${x}" y1="3" x2="${x}" y2="271" stroke="rgba(255,0,200,0.04)" stroke-width="0.5"/>`)
  }
  for (let y = 0; y < 274; y += 40) {
    lines.push(`<line x1="3" y1="${y}" x2="957" y2="${y}" stroke="rgba(255,0,200,0.03)" stroke-width="0.5"/>`)
  }
  return lines.join('\n  ')
}

export function generateHearts(count: number): string {
  const rand = seededRand(55)
  const hearts: string[] = []

  for (let i = 0; i < count; i++) {

    const startX = rand() * 920 + 20
    const startY = rand() * 240 + 15

    const s = rand() * 3 + 10

    const colors = [
      '#ffb3d9',
      '#ffc8ec',
      '#cdb8ff',
      '#ffdca8',
    ]

    const c = colors[Math.floor(rand() * colors.length)]

    const dur = (rand() * 10 + 12).toFixed(2)
    const delay = (rand() * 16).toFixed(2)

    // random movement positions
    const p1x = rand() * 920
    const p1y = rand() * 240

    const p2x = rand() * 920
    const p2y = rand() * 240

    const p3x = rand() * 920
    const p3y = rand() * 240

    hearts.push(`
    <g>

      <path
        d="
        M0,${s * 0.3}
        C0,0
        ${-s},0
        ${-s},${s * 0.4}
        C${-s},${s * 0.8}
        0,${s * 1.2}
        0,${s * 1.2}
        C0,${s * 1.2}
        ${s},${s * 0.8}
        ${s},${s * 0.4}
        C${s},0
        0,0
        0,${s * 0.3}
        "
        fill="${c}"
        opacity="0.8"
      >

        <!-- move everywhere -->
        <animateTransform
          attributeName="transform"
          type="translate"
          values="
            ${startX} ${startY};
            ${p1x} ${p1y};
            ${p2x} ${p2y};
            ${p3x} ${p3y};
            ${startX} ${startY}
          "
          dur="${dur}s"
          begin="${delay}s"
          repeatCount="indefinite"
        />

        <!-- rotation -->
        <animateTransform
          attributeName="transform"
          additive="sum"
          type="rotate"
          values="
            0;
            180;
            360
          "
          dur="${(Number(dur) * 0.8).toFixed(2)}s"
          begin="${delay}s"
          repeatCount="indefinite"
        />

        <!-- pulse -->
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="${(Number(dur) * 0.5).toFixed(2)}s"
          begin="${delay}s"
          repeatCount="indefinite"
        />

      </path>

    </g>
    `)
  }

  return hearts.join('\n')
}

export function generateStarsKawaii(
  count: number,
  c1: string,
  c2: string,
): string {

  const rand = seededRand(99)
  const stars: string[] = []

  for (let i = 0; i < count; i++) {

    const x = rand() * 960
    const y = rand() * 274
    const r = rand() * 1.8 + 2

    const col =
      rand() > 0.6
        ? c1
        : rand() > 0.4
        ? c2
        : '#ffffff'

    stars.push(`
      <circle
        cx="${x.toFixed(1)}"
        cy="${y.toFixed(1)}"
        r="${r.toFixed(1)}"
        fill="${col}"
        opacity="${(rand() * 0.8 + 0.2).toFixed(2)}"
      />
    `)
  }

  return stars.join('\n')
}

export function generateKawaiiDecor(count: number): string {

  const rand = seededRand(777)
  const out: string[] = []

  const items = ['✦', '☁', '✿', '♡', '⭐']

  for (let i = 0; i < count; i++) {

    const x = rand() * 930 + 15
    const y = rand() * 250 + 20

    const size = rand() * 10 + 50

    const item = items[Math.floor(rand() * items.length)]

    const colors = [
      '#ffb6d9',
      '#c7b8ff',
      '#fff2a8',
      '#ffffff',
      '#b7e8ff',
    ]

    const color = colors[Math.floor(rand() * colors.length)]

    out.push(`
      <text
        x="${x}"
        y="${y}"
        font-size="${size}"
        fill="${color}"
        opacity="0.9"
      >
        ${item}
      </text>
    `)
  }

  return out.join('\n')
}

export function greenIcon(iconSvg: string): string {
  return iconSvg.replace(/fill="#(?:fff|ffffff|ccc|ddd|eee|aaa)"/gi, 'fill="#00ff88"')
}

