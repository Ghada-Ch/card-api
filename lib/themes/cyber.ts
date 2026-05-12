import type { CardParams } from '@/lib/generateCard'
import { esc, trunc, toInitials, userFromUrl, generateMatrixRain, generateScanlines, greenIcon } from '@/lib/svg/utils'
import { discordIcon, githubIcon, linkedinIcon, twitterIcon } from '@/lib/svg/icons'

export function cyberCard(p: Required<CardParams>): string {
  const tags = p.tags.slice(0, 5)
  const initials = p.initials || toInitials(p.name)

  const PILL_H = 26
  function pillWidth(t: string) { return t.length * 7.5 + 24 }
  let pillX = 0
  const pillData = tags.map(t => {
    const w = pillWidth(t)
    const x = pillX
    pillX += w + 12
    return { t, x, w }
  })

  const socials = [
    p.github && {
      key: 'github',
      icon: githubIcon,
      label: userFromUrl(p.github),
      href: p.github.startsWith('http')
      ? p.github
      : `https://github.com/${p.github}`,
    },
    p.twitter && {
      key: 'twitter',
      icon: twitterIcon,
      label: userFromUrl(p.twitter),
      href: p.twitter.startsWith('http')
      ? p.twitter
      : `https://twitter.com/${p.twitter}`,
    },
    p.linkedin && {
      key: 'linkedin',
      icon: linkedinIcon,
      label: userFromUrl(p.linkedin),
      href: p.linkedin.startsWith('http')
      ? p.linkedin
      : `https://linkedin.com/in/${p.linkedin}`,
    },
    p.discord && {
      key: 'discord',
      icon: discordIcon,
      label: p.discord,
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

  const matrixChars = generateMatrixRain(80)

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="960" height="274" viewBox="0 0 960 274" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @keyframes pulseGlow { 0%, 100% { filter: drop-shadow(0 0 2px #00ff88); } 50% { filter: drop-shadow(0 0 8px #00ff88); } }
      @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      @keyframes glitch { 
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 1px); }
        40% { transform: translate(-1px, -1px); }
        60% { transform: translate(2px, 1px); }
        80% { transform: translate(1px, -1px); }
        100% { transform: translate(0); }
      }
      text { font-family: 'Courier New', monospace; }
      .name-text { font-weight: 900; fill: #ffffff; text-shadow: 2px 0 0 #00e5ff, -2px 0 0 #00ff88; letter-spacing: 2px; }
      .role-text { font-weight: 600; fill: #00e5ff; }
      .pill-text { font-weight: 700; letter-spacing: 1.5px; fill: #00ff88; }
      .initial-text { font-weight: 900; fill: #00ff88; }
      .scanline { stroke: rgba(0, 255, 136, 0.08); stroke-width: 1; }
      .hud-accent { animation: pulseGlow 4s infinite; }
      .typing-cursor { animation: blink 1s step-end infinite; }
    </style>
    
    <linearGradient id="borderGradCyber" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00e5ff" />
      <stop offset="50%" stop-color="#00ff88" />
      <stop offset="100%" stop-color="#004422" />
    </linearGradient>

    <!-- Technical Background Grid -->
    <pattern id="techGrid" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(0, 255, 136, 0.05)" stroke-width="1"/>
      <circle cx="30" cy="30" r="1" fill="rgba(0, 229, 255, 0.3)" />
    </pattern>
  </defs>

  <!-- Animated Border & Base -->
  <rect x="0" y="0" width="960" height="274" rx="14" fill="url(#borderGradCyber)"/>
  <rect x="2" y="2" width="956" height="270" rx="12" fill="#040c08"/>
  
  <!-- Tech Grid Layer -->
  <rect x="2" y="2" width="956" height="270" rx="12" fill="url(#techGrid)"/>

  <!-- The Matrix Rain Layer -->
  <g opacity="0.3">${matrixChars}</g>

  <!-- Corner Brackets (HUD UI) -->
  <g stroke="#00e5ff" stroke-width="2" fill="none" opacity="0.7">
    <path d="M 20 40 L 20 20 L 40 20" />
    <path d="M 940 40 L 940 20 L 920 20" />
    <path d="M 20 234 L 20 254 L 40 254" />
    <path d="M 940 234 L 940 254 L 920 254" />
  </g>

  <!-- Moving Scanline Effect -->
  <rect x="2" y="2" width="956" height="4" fill="rgba(0, 229, 255, 0.2)">
    <animate attributeName="y" from="-10" to="280" dur="6s" repeatCount="indefinite" />
  </rect>

  <!-- Advanced Avatar HUD System -->
  <g transform="translate(100, 137)">
    <!-- Crosshairs -->
    <path d="M 0 -85 L 0 -50 M 0 50 L 0 85 M -85 0 L -50 0 M 50 0 L 85 0" stroke="rgba(0, 229, 255, 0.3)" stroke-width="1" />
    
    <!-- Outer Targeting Brackets -->
    <path d="M -50 -60 L -60 -60 L -60 -50 M 50 -60 L 60 -60 L 60 -50 M -50 60 L -60 60 L -60 50 M 50 60 L 60 60 L 60 50" stroke="#00ff88" stroke-width="2" opacity="0.8">
       <animateTransform attributeName="transform" type="scale" values="1;1.05;1" dur="4s" repeatCount="indefinite"/>
    </path>

    <!-- Rotating Data Rings -->
    <circle r="68" fill="none" stroke="rgba(0,255,136,0.15)" stroke-width="4" stroke-dasharray="10 5 2 5" />
    
    <circle r="60" fill="none" stroke="#00e5ff" stroke-width="1.5" stroke-dasharray="40,160" opacity="0.8">
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" />
    </circle>

    <circle r="52" fill="none" stroke="#00ff88" stroke-width="2" stroke-dasharray="15 15 5 15" opacity="0.6">
      <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="12s" repeatCount="indefinite" />
    </circle>

    <!-- Core -->
    <circle r="44" fill="rgba(0, 40, 20, 0.8)" stroke="#00ff88" stroke-width="1" class="hud-accent" />

    <text class="initial-text" text-anchor="middle" y="14" font-size="42">
      <tspan x="0">${esc(initials.slice(0,1))}</tspan>
      <tspan x="16">${esc(initials.slice(1,2) || initials.slice(0,1))}</tspan>
    </text>
  </g>

  <!-- Identity Info / Terminal -->
  <g transform="translate(180, 90)">
    <text font-size="14" fill="rgba(0, 255, 136, 0.6)" y="-20">INITIATING SECURE CONNECTION...</text>
   
<defs>
  <clipPath id="nameClip">
    <rect
      x="0"
      y="-16"
      width="0"
      height="60"
    >
      <animate
        attributeName="width"
        from="0"
        to="420"
        dur="4s"
        repeatCount="indefinite"
      />
    </rect>
  </clipPath>
</defs>

<g>
  <text class="name-text" x="0" y="20" font-size="44" clip-path="url(#nameClip)">
    ${esc(trunc(p.name, 20))}
  </text>

  <rect x="0" y="-10" width="2" height="42" fill="#00ff88">
  <!-- move with typing -->
  <animate
    attributeName="x"
    from="0"
    to="420"
    keyTimes="0;0.7;0.9;1"
    dur="4s"
    repeatCount="indefinite"
  />

  <!-- blink ONLY during typing -->
  <animate
    attributeName="opacity"
    values="
      1;0;1;0;1;0;1;0;1;
      1;1;1;0
    "
    keyTimes="
      0;
      0.08;
      0.16;
      0.24;
      0.32;
      0.40;
      0.48;
      0.56;
      0.64;
      0.70;
      0.88;
      0.95;
      1
    "
    dur="3s"
    repeatCount="indefinite"
  />
</rect>
</g>    
    <text class="role-text" x="0" y="55" font-size="16">
      <tspan fill="#00ff88">root@sys</tspan><tspan fill="#fff">:~#</tspan> ./execute_role -u "${esc(trunc(p.role, 35))}"<tspan class="typing-cursor" fill="#00e5ff">_</tspan>
    </text>
  </g>

  <!-- Sci-Fi Polygon Tech Pills -->
  <g transform="translate(260, 175)">
    ${pillData.map(({ t, x, w }) => `
    <g transform="translate(${x},0)">
      <!-- Chamfered Polygon Base -->
      <polygon points="0,6 6,0 ${w},0 ${w},${PILL_H-6} ${w-6},${PILL_H} 0,${PILL_H}" fill="rgba(0, 30, 15, 0.7)" stroke="#00ff88" stroke-width="1" />
      <!-- Cyan Accent Bar -->
      <rect x="0" y="6" width="2" height="${PILL_H-12}" fill="#00e5ff" />
      <text class="pill-text" x="${w / 2}" y="${PILL_H / 2 + 4}" font-size="11" text-anchor="middle">${esc(t.toUpperCase())}</text>
    </g>`).join('')}
  </g>

  <!-- Elite Socials with Circuit Traces -->
  ${socials.map(({ key, icon, label }, i) => {
    const y = 45 + i * 48
    const w = 70 + label.length * 8;
    return `
    <g transform="translate(760, ${y})">
      <!-- Circuit Board Routing Line -->
      <path d="M -60 17 L -30 17 L -20 27 L 0 27" fill="none" stroke="rgba(0, 229, 255, 0.4)" stroke-width="1.5" />
      <circle cx="-60" cy="17" r="2" fill="#00e5ff" />
      
      <!-- Container -->

  <polygon
    points="0,4 4,0 ${w},0 ${w},30 ${w - 4},34 0,34"
    fill="rgba(0, 20, 10, 0.6)"
    stroke="rgba(0, 255, 136, 0.3)"
    stroke-width="1"
  />      
      <!-- Icon & Text -->
      <g transform="translate(8, 5)" opacity="0.9">${greenIcon(icon)}</g>
      <text x="44" y="22" font-size="14" fill="#aaffd4" font-weight="600" letter-spacing="1px">${esc(trunc(label, 14))}</text>
    </g>`
  }).join('')}

  <!-- System Status Decor -->
  <g transform="translate(790, 20)">
    <circle cx="0" cy="-4" r="3" fill="#00ff88" class="typing-cursor" />
    <text x="10" y="0" font-size="10" fill="#00ff88" font-weight="bold" letter-spacing="2px">SYS.ONLINE</text>
  </g>

  <!-- Final Overlay Scanlines -->
  ${generateScanlines()}
</svg>`
}