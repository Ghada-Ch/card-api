/// lib/themes/kawaii.ts
import type { CardParams } from '@/lib/generateCard'
import {
  esc,
  trunc,
  toInitials,
  userFromUrl,
  generateStarsKawaii,
  generateHearts,
  generateKawaiiDecor,
} from '@/lib/svg/utils'

import {
  discordIcon,
  githubIcon,
  linkedinIcon,
  twitterIcon,
} from '@/lib/svg/icons'

export function kawaiiCard(p: Required<CardParams>): string {
  const tags = p.tags.slice(0, 5)
  const initials = p.initials || toInitials(p.name)

  const socials = [
    p.github && {
      key: 'github',
      icon: githubIcon,
      label: userFromUrl(p.github),
      color: '#ffe3b0',
      href: p.github.startsWith('http')
      ? p.github
      : `https://github.com/${p.github}`,
    },
    p.twitter && {
      key: 'twitter',
      icon: twitterIcon,
      label: userFromUrl(p.twitter),
      color: '#b8efff',
      href: p.twitter.startsWith('http')
      ? p.twitter
      : `https://twitter.com/${p.twitter}`,
    },
    p.linkedin && {
      key: 'linkedin',
      icon: linkedinIcon,
      label: userFromUrl(p.linkedin),
      color: '#d8c8ff',
      href: p.linkedin.startsWith('http')
      ? p.linkedin
      : `https://linkedin.com/in/${p.linkedin}`,
    },
    p.discord && {
      key: 'discord',
      icon: discordIcon,
      label: p.discord,
      color: '#ffc7e4',
      href: p.discord.startsWith('http')
      ? p.discord
      : `https://discord.com/users/${p.discord}`,
    },
  ].filter(Boolean) as {
    key: string
    icon: string
    label: string
    color: string
    href: string
  }[]

  const pillColors = [
    ['#fff0bf', '#e0c269'],
    ['#ffd2e8', '#e59ac1'],
    ['#d6f3ff', '#95d7f2'],
    ['#dcf7d4', '#a1e0a3'],
    ['#eadcff', '#c39dff'],
  ]

  const sparkles = Array.from({ length: 14 }, (_, i) => {
    const x = 70 + ((i * 63) % 820)
    const y = 28 + ((i * 37) % 210)
    const r = 1.3 + (i % 3) * 0.6
    const delay = (i % 7) * 0.35
    const dur = 2.8 + (i % 5) * 0.4
    return { x, y, r, delay, dur }
  })

  return `<?xml version="1.0" encoding="UTF-8"?>

<svg
  width="960"
  height="274"
  viewBox="0 0 960 274"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>

<defs>

<style>
  text {
    font-family: 'Fredoka', 'Poppins', sans-serif;
  }

  .pixel {
    font-family: 'Press Start 2P', monospace;
  }

  .name {
    font-size: 38px;
    font-weight: 900;
    letter-spacing: 3px;
  }

  .bgname {
    font-size: 44px;
    font-weight: 800;
    letter-spacing: 2px;
  }

  .role {
    font-size: 18px;
    letter-spacing: 1px;
  }

  .handle {
    font-size: 16px;
    font-weight: 700;
  }

  .tag {
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1px;
  }
</style>

<!-- BACKGROUND GRADIENT -->
<linearGradient id="bgMain" x1="0" y1="0" x2="960" y2="274">
  <stop offset="0%"   stop-color="#fff1f7"/>
  <stop offset="20%"  stop-color="#f7ecff"/>
  <stop offset="48%"  stop-color="#eef8ff"/>
  <stop offset="76%"  stop-color="#fff0f7"/>
  <stop offset="100%" stop-color="#fff5e6"/>
</linearGradient>

<!-- BORDER GRADIENT -->
<linearGradient id="borderGrad" x1="0" y1="0" x2="960" y2="274">
  <stop offset="0%"   stop-color="#f3b7dc"/>
  <stop offset="40%"  stop-color="#cdb8ff"/>
  <stop offset="70%"  stop-color="#a9e7ff"/>
  <stop offset="100%" stop-color="#ffd7b0"/>
</linearGradient>

<!-- RAINBOW NAME GRADIENT (matches photo: pink → yellow → mint → blue → lavender) -->
<linearGradient id="nameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
  <stop offset="0%"   stop-color="#ff9de2"/>
  <stop offset="25%"  stop-color="#ffde9d"/>
  <stop offset="50%"  stop-color="#9dffd4"/>
  <stop offset="75%"  stop-color="#9dc8ff"/>
  <stop offset="100%" stop-color="#d49dff"/>
</linearGradient>

<!-- ORB GRADIENT -->
<linearGradient id="orbGrad" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0%"   stop-color="#fff5fb"/>
  <stop offset="40%"  stop-color="#dfccff"/>
  <stop offset="100%" stop-color="#c5f1ff"/>
</linearGradient>

<!-- PILL GLOW -->
<linearGradient id="pillGlow" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.75"/>
  <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>

<!-- FILTERS -->
<filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
  <feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#d0b2d4" flood-opacity="0.42"/>
</filter>

<filter id="deepShadow" x="-35%" y="-35%" width="170%" height="170%">
  <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#a78db1" flood-opacity="0.22"/>
</filter>

<filter id="blurGlow">
  <feGaussianBlur stdDeviation="9" result="b"/>
  <feMerge>
    <feMergeNode in="b"/>
    <feMergeNode in="SourceGraphic"/>
  </feMerge>
</filter>

<!-- VIGNETTE -->
<radialGradient id="vignette" cx="50%" cy="45%" r="70%">
  <stop offset="0%"   stop-color="#ffffff" stop-opacity="0"/>
  <stop offset="100%" stop-color="#9a7aa8" stop-opacity="0.12"/>
</radialGradient>

<clipPath id="nameClip">
  <rect x="240" y="30" width="390" height="72" rx="18" />
</clipPath>

<!-- REDUCED BLUR for more visible blobs (was 40, now 22) -->
<filter id="blur">
  <feGaussianBlur stdDeviation="22" />
</filter>

<!-- STRONGER BLOB GRADIENTS with explicit stop-opacity -->
<radialGradient id="pink">
  <stop offset="0%"   stop-color="#ffb3d9" stop-opacity="0.88"/>
  <stop offset="100%" stop-color="#ffb3d9" stop-opacity="0"/>
</radialGradient>

<radialGradient id="blue">
  <stop offset="0%"   stop-color="#9de7ff" stop-opacity="0.88"/>
  <stop offset="100%" stop-color="#9de7ff" stop-opacity="0"/>
</radialGradient>

<radialGradient id="purple">
  <stop offset="0%"   stop-color="#cdb8ff" stop-opacity="0.88"/>
  <stop offset="100%" stop-color="#cdb8ff" stop-opacity="0"/>
</radialGradient>

<radialGradient id="yellow">
  <stop offset="0%"   stop-color="#ffeaa8" stop-opacity="0.88"/>
  <stop offset="100%" stop-color="#ffeaa8" stop-opacity="0"/>
</radialGradient>

</defs>

<!-- OUTER FRAME -->
<rect width="960" height="274" rx="28" fill="url(#borderGrad)">
  <animate attributeName="opacity" values="0.98;1;0.98" dur="6s" repeatCount="indefinite" />
</rect>

<rect
  x="6"
  y="6"
  width="948"
  height="262"
  rx="24"
  fill="url(#bgMain)"
  stroke="rgba(120,70,120,0.14)"
  stroke-width="2"
/>

<!-- DREAMY BACKGROUND BLOBS (stronger opacity, less blur) -->
<g filter="url(#blur)" opacity="1">
  <circle cx="180" cy="80" r="140" fill="url(#pink)">
    <animate attributeName="cx" values="180;220;180" dur="8s" repeatCount="indefinite"/>
  </circle>

  <circle cx="760" cy="60" r="160" fill="url(#blue)">
    <animate attributeName="cy" values="60;90;60" dur="10s" repeatCount="indefinite"/>
  </circle>

  <circle cx="720" cy="220" r="180" fill="url(#purple)">
    <animate attributeName="cx" values="720;680;720" dur="12s" repeatCount="indefinite"/>
  </circle>

  <circle cx="300" cy="220" r="150" fill="url(#yellow)">
    <animate attributeName="cy" values="220;200;220" dur="9s" repeatCount="indefinite"/>
  </circle>
</g>

<rect
  x="6"
  y="6"
  width="948"
  height="262"
  rx="24"
  fill="url(#vignette)"
/>

<!-- SUBTLE BACKGROUND GLOW -->
<g opacity="0.8" filter="url(#blurGlow)">
  <circle cx="140" cy="84" r="52" fill="#ffe1f2" fill-opacity="0.35">
    <animate attributeName="opacity" values="0.25;0.45;0.25" dur="5.2s" repeatCount="indefinite" />
  </circle>
  <circle cx="820" cy="202" r="64" fill="#d8ecff" fill-opacity="0.28">
    <animate attributeName="opacity" values="0.18;0.38;0.18" dur="6.4s" repeatCount="indefinite" />
  </circle>
</g>

<!-- DECOR -->
${generateStarsKawaii(78, '#ffb8dc', '#c4b5ff')}
${generateHearts(12)}
${generateKawaiiDecor(18)}

<!-- FLOATING SPARKLES -->
${sparkles
  .map(
    (s) => `
<g transform="translate(${s.x} ${s.y})" opacity="0.65">
  <circle r="${s.r}" fill="#ffffff">
    <animate attributeName="opacity" values="0.15;1;0.15" dur="${s.dur}s" begin="${s.delay}s" repeatCount="indefinite" />
    <animateTransform attributeName="transform" type="scale" values="1;1.8;1" dur="${s.dur}s" begin="${s.delay}s" repeatCount="indefinite" />
  </circle>
</g>`,
  )
  .join('')}

<!-- CORNERS -->
<g stroke="#7f5f88" stroke-width="5" stroke-linecap="round" opacity="0.78">
  <path d="M24 42 V20 H46"/>
  <path d="M936 42 V20 H914"/>
  <path d="M24 232 V254 H46"/>
  <path d="M936 232 V254 H914"/>
</g>

<!-- LEFT ORB -->
<g transform="translate(140 128)" filter="url(#deepShadow)">
  <g>
    <circle r="78" fill="rgba(255,255,255,0.58)" filter="url(#softShadow)" />
    <circle r="68" fill="url(#orbGrad)" stroke="#9f7eb0" stroke-width="3" />

    <g opacity="0.9">
      <ellipse rx="82" ry="35" transform="rotate(18)" fill="none" stroke="#8fa7ff" stroke-width="4">
        <animateTransform attributeName="transform" type="rotate" from="18 0 0" to="378 0 0" dur="10s" repeatCount="indefinite" />
      </ellipse>
      <ellipse rx="82" ry="35" transform="rotate(-28)" fill="none" stroke="#d09eff" stroke-width="4">
        <animateTransform attributeName="transform" type="rotate" from="-28 0 0" to="332 0 0" dur="12s" repeatCount="indefinite" />
      </ellipse>
      <ellipse rx="82" ry="35" transform="rotate(72)" fill="none" stroke="#c3a5ff" stroke-width="4">
        <animateTransform attributeName="transform" type="rotate" from="72 0 0" to="432 0 0" dur="14s" repeatCount="indefinite" />
      </ellipse>
      <ellipse rx="82" ry="35" transform="rotate(-72)" fill="none" stroke="#ffc6df" stroke-width="4">
        <animateTransform attributeName="transform" type="rotate" from="-72 0 0" to="288 0 0" dur="16s" repeatCount="indefinite" />
      </ellipse>
    </g>

    <circle cx="-18" cy="-22" r="14" fill="#ffffff" fill-opacity="0.5">
      <animate attributeName="cy" values="-22;-28;-22" dur="3.6s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.35;0.65;0.35" dur="3.6s" repeatCount="indefinite" />
    </circle>

    <text
      x="0"
      y="16"
      text-anchor="middle"
      font-size="52"
      font-weight="900"
      fill="#7b5585"
    >
      ${esc(initials)}
    </text>
  </g>

  <animateTransform
    attributeName="transform"
    type="translate"
    values="140 128;140 123;140 128"
    dur="4.8s"
    repeatCount="indefinite"
  />
</g>

<!-- ROLE / HEADER -->
<text
  x="250"
  y="152"
  class="pixel"
  font-size="18"
  fill="#7c5a84"
>
  ${esc(trunc(p.role, 35))} 💜
</text>

<!-- NAME — 3 layers: white stroke base, rainbow fill, shimmer sweep -->
<g>
  <!-- Layer 1: thick white stroke for chunky outline effect -->
  <text
    x="250"
    y="100"
    class="name"
    fill="url(#nameGrad)"
    stroke="#ffffff"
    stroke-width="10"
    paint-order="stroke"
  >
    ${esc(trunc(p.name.toUpperCase(), 18))}
  </text>

  <!-- Layer 2: rainbow gradient fill on top -->
  <text
    x="250"
    y="100"
    class="name"
    fill="url(#nameGrad)"
  >
    ${esc(trunc(p.name.toUpperCase(), 18))}
  </text>

  <!-- Shimmer sweep bar -->
  <rect x="300" y="200" width="320" height="10" rx="5" fill="#ffffff" opacity="0.0">
    <animate attributeName="x" values="300;620;300" dur="4.5s" repeatCount="indefinite" />
    <animate attributeName="opacity" values="0;0.45;0" dur="4.5s" repeatCount="indefinite" />
  </rect>

  <rect
    x="300"
    y="200"
    width="120"
    height="4"
    rx="2"
    fill="#ff02d5"
    opacity="0.55"
    filter="url(#blurGlow)"
  >
    <animate attributeName="x" values="300;620;300" dur="4.5s" repeatCount="indefinite" />
  </rect>
</g>

<!-- TAGS -->
<g transform="translate(50 220)">
  ${tags
    .map((tag, i) => {
      const col = i % 5
      const row = Math.floor(i / 5)

      const cellW = 136
      const cellH = 42

      const width = Math.min(Math.max(tag.length * 10 + 16, 84), 120)
      const x = col * cellW + (cellW - width) / 2
      const y = row * cellH

      const [bg, border] = pillColors[i % pillColors.length]

      return `
      <g transform="translate(${x} ${y})">
        <rect
          width="${width}"
          height="34"
          rx="17"
          fill="${bg}"
          stroke="${border}"
          stroke-width="3"
          filter="url(#softShadow)"
        />
        <rect
          width="${width}"
          height="12"
          rx="6"
          fill="url(#pillGlow)"
          opacity="0.7"
        />
        <text
          x="${width / 2}"
          y="22"
          text-anchor="middle"
          class="tag"
          fill="#694e70"
        >
          ${esc(tag.toUpperCase())}
        </text>
      </g>
      `
    })
    .join('')}
</g>

<!-- DIVIDER -->
<line
  x1="710"
  y1="48"
  x2="710"
  y2="222"
  stroke="rgba(120,80,120,0.24)"
  stroke-width="2"
/>

<!-- SOCIALS -->
${socials
  .map((s, i) => {
    const itemHeight = 46
    const totalHeight = socials.length * itemHeight
    const startY = (274 - totalHeight) / 2

    const y = startY + i * itemHeight

    return `
    <a href="${esc(s.href)}" target="_blank">
      <g transform="translate(738 ${y})">
        <circle
          cx="20"
          cy="20"
          r="20"
          fill="${s.color}"
          stroke="rgba(120,80,120,0.34)"
          stroke-width="2"
          filter="url(#softShadow)"
        >
          <animate attributeName="r" values="20;21.5;20" dur="4s" repeatCount="indefinite" />
        </circle>

        <g transform="translate(4 4)">
          ${s.icon}
        </g>

        <text x="52" y="26" class="handle" fill="#6d4c70">
          ${esc(trunc(s.label, 16))}
        </text>
      </g>
    </a>
    `
  })
  .join('')}

<!-- FINAL GLASS HIGHLIGHT -->
<rect
  x="16"
  y="16"
  width="928"
  height="242"
  rx="22"
  fill="none"
  stroke="rgba(255,255,255,0.28)"
  stroke-width="1.5"
/>

</svg>`
}