// lib/themes/neon.ts
import type { CardParams } from '@/lib/generateCard'
import { esc, trunc, toInitials, userFromUrl, generateStarsColored } from '@/lib/svg/utils'
import { discordIcon, githubIcon, linkedinIcon } from '@/lib/svg/icons'

// Build a proper gear path: numTeeth teeth, centered at (cx,cy)
function buildGearPath(cx: number, cy: number, innerR: number, outerR: number, numTeeth: number, toothRatio = 0.4): string {
  const step = (Math.PI * 2) / numTeeth
  const half = (step * toothRatio) / 2
  let d = ''
  for (let i = 0; i < numTeeth; i++) {
    const a = i * step - Math.PI / 2
    const p0 = { x: cx + innerR * Math.cos(a - half * 1.3), y: cy + innerR * Math.sin(a - half * 1.3) }
    const p1 = { x: cx + outerR * Math.cos(a - half), y: cy + outerR * Math.sin(a - half) }
    const p2 = { x: cx + outerR * Math.cos(a + half), y: cy + outerR * Math.sin(a + half) }
    const p3 = { x: cx + innerR * Math.cos(a + half * 1.3), y: cy + innerR * Math.sin(a + half * 1.3) }
    const nextA = (i + 1) * step - Math.PI / 2
    const p4 = { x: cx + innerR * Math.cos(nextA - half * 1.3), y: cy + innerR * Math.sin(nextA - half * 1.3) }
    if (i === 0) d += `M${p0.x.toFixed(2)},${p0.y.toFixed(2)}`
    else d += `L${p0.x.toFixed(2)},${p0.y.toFixed(2)}`
    d += ` L${p1.x.toFixed(2)},${p1.y.toFixed(2)}`
    d += ` L${p2.x.toFixed(2)},${p2.y.toFixed(2)}`
    d += ` L${p3.x.toFixed(2)},${p3.y.toFixed(2)}`
    d += ` A${innerR},${innerR} 0 0,1 ${p4.x.toFixed(2)},${p4.y.toFixed(2)}`
  }
  return d + ' Z'
}

export function neonCard(p: Required<CardParams>): string {
  const tags = p.tags.slice(0, 4)
  const initials = p.initials || toInitials(p.name)

  const PILL_H = 34
  function pillWidth(t: string) { return Math.max(t.length * 10 + 48, 120) }
  let pillX = 0
  const pillData = tags.map(t => {
    const w = pillWidth(t); const x = pillX; pillX += w + 16; return { t, x, w }
  })
  const totalPillsW = pillX - 16
  const pillsStartX = 280 + (460 - totalPillsW) / 2

  // Custom X Icon path to replace Twitter bird
  const xIcon = `<path d="M18.188 2.25h3.522l-7.697 8.795 9.043 11.94h-7.08l-5.545-7.247-6.34 7.247H.568l8.21-9.38L0 2.25h7.26l5.013 6.643L18.188 2.25z" fill="currentColor"/>`

 const socials = [
  p.github?.trim() && {
    key: 'github',
    icon: githubIcon,
    label: userFromUrl(p.github),
    color: '#bc13fe',
    glow: 'url(#neonGlow)',
    href: p.github.startsWith('http')
      ? p.github
      : `https://github.com/${p.github}`,
  },

  p.twitter?.trim() && {
    key: 'twitter',
    icon: xIcon,
    label: userFromUrl(p.twitter),
    color: '#ffaa00',
    glow: 'url(#goldGlow)',
    href: p.twitter.startsWith('http')
      ? p.twitter
      : `https://twitter.com/${p.twitter}`,
  },

  p.linkedin?.trim() && {
    key: 'linkedin',
    icon: linkedinIcon,
    label: userFromUrl(p.linkedin),
    color: '#00d4ff',
     glow: 'url(#cyanGlow)',
    href: p.linkedin.startsWith('http')
      ? p.linkedin
      : `https://linkedin.com/in/${p.linkedin}`,
  },
].filter(Boolean) as {
  key: string
  icon: string
  label: string
  color: string
  glow: string
  href: string
}[]

  // Gear geometry positioned exactly as in image
  const GX = 175, GY = 145
  const outerGear   = buildGearPath(GX, GY, 74,  88,  16, 0.40)
  const middleGear  = buildGearPath(GX, GY, 54,  66,  12, 0.45)

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1000" height="310" viewBox="0 0 1000 310" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&amp;family=Dancing+Script:wght@700&amp;display=swap');
      text               { font-family: 'Orbitron', 'Courier New', monospace; }
      .name-text         { font-family: 'Dancing Script', 'Brush Script MT', cursive; font-weight: 700; }
      .role-text         { font-family: 'Orbitron', sans-serif; font-weight: 500; }
      .pill-text         { font-weight: 700; letter-spacing: 1.5px; }
      .initials-text     { font-weight: 900; font-family: 'Orbitron', sans-serif; letter-spacing: 2px; }
      .mono              { font-family: 'Courier New', monospace; }
      @keyframes spin     { from { transform-origin: ${GX}px ${GY}px; transform: rotate(0deg);   }
                            to   { transform-origin: ${GX}px ${GY}px; transform: rotate(360deg);  } }
      @keyframes spin-rev { from { transform-origin: ${GX}px ${GY}px; transform: rotate(0deg);   }
                            to   { transform-origin: ${GX}px ${GY}px; transform: rotate(-360deg); } }
      .gear-outer  { animation: spin     28s linear infinite; }
      .gear-middle { animation: spin-rev 18s linear infinite; }
      .gear-ring1  { animation: spin     40s linear infinite; transform-origin: ${GX}px ${GY}px; }
      .gear-ring2  { animation: spin-rev 22s linear infinite; transform-origin: ${GX}px ${GY}px; }
    </style>

    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%"   stop-color="#0a0518"/>
      <stop offset="50%"  stop-color="#050110"/>
      <stop offset="100%" stop-color="#081028"/>
    </linearGradient>
    <radialGradient id="nebula1" cx="30%" cy="50%" r="55%">
      <stop offset="0%"   stop-color="#551188" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#050110" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nebula2" cx="70%" cy="40%" r="50%">
      <stop offset="0%"   stop-color="#003366" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#050110" stop-opacity="0"/>
    </radialGradient>
    
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%"   stop-color="#bc13fe"/>
      <stop offset="50%"  stop-color="#ff00aa"/>
      <stop offset="100%" stop-color="#00d4ff"/>
    </linearGradient>
    <linearGradient id="nameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#ff88ff"/>
      <stop offset="50%"  stop-color="#e022ff"/>
      <stop offset="100%" stop-color="#00d4ff"/>
    </linearGradient>
    <linearGradient id="pillGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#bc13fe"/>
      <stop offset="100%" stop-color="#e022ff"/>
    </linearGradient>

    <filter id="neonGlow" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="3.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="8" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="cyanGlow" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="3.5" result="b"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0.9 1 0 0.2  0 0 1 0 1  0 0 0 1.2 0" in="b" result="c"/>
      <feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="goldGlow" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.6  0 0 0 0 0  0 0 0 1.5 0" in="b" result="c"/>
      <feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect width="1000" height="310" fill="url(#bgGrad)"/>
  <rect width="1000" height="310" fill="url(#nebula1)"/>
  <rect width="1000" height="310" fill="url(#nebula2)"/>
  ${generateStarsColored(250, '#ff44ff', '#44ddff')}

  <path d="M 40,20 
           L 240,20 C 245,20 250,25 250,30 L 250,50 C 250,55 255,60 260,60
           L 530,60 C 535,60 540,55 540,50 L 540,30 C 540,25 545,20 550,20
           L 750,20 C 755,20 760,25 760,30 L 760,50 C 760,55 765,60 770,60
           L 950,60 C 965,60 980,75 980,90
           L 980,260 C 980,275 965,290 950,290
           L 750,290 C 745,290 740,295 740,300 L 740,300 C 740,305 735,310 730,310
           L 270,310 C 265,310 260,305 260,300 L 260,300 C 260,295 255,290 250,290
           L 50,290 C 35,290 20,275 20,260
           L 20,90 C 20,75 30,20 40,20 Z" 
        fill="rgba(5,1,16,0.5)" stroke="url(#borderGrad)" stroke-width="2.5" filter="url(#neonGlow)"/>

  <path d="M 45,26 
           L 235,26 C 240,26 245,31 245,36 L 245,50 C 245,55 250,60 255,60
           L 535,60 C 540,60 545,55 545,50 L 545,36 C 545,31 550,26 555,26
           L 745,26 C 750,26 755,31 755,36 L 755,50 C 755,55 760,60 765,60
           L 945,60 C 955,60 965,70 965,80 L 965,260 C 965,270 955,280 945,280
           L 745,280 C 740,280 735,285 735,290 L 265,290 C 265,285 260,280 255,280
           L 55,280 C 45,280 35,270 35,260 L 35,80 C 35,70 40,26 45,26 Z" 
        fill="none" stroke="rgba(188,19,254,0.4)" stroke-width="1.2"/>

  <path d="M ${GX+90},${GY-10} L ${GX+120},${GY-10} L ${GX+140},${GY-80} L ${GX+180},${GY-80}" fill="none" stroke="#bc13fe" stroke-width="2" filter="url(#neonGlow)"/>
  <path d="M ${GX+100},${GY+20} L ${GX+130},${GY+20} L ${GX+150},${GY+60} L ${GX+220},${GY+60}" fill="none" stroke="#00d4ff" stroke-width="2" filter="url(#cyanGlow)"/>

  <path d="M 760,110 L 780,110 L 790,90 L 810,90" fill="none" stroke="#bc13fe" stroke-width="1.5" filter="url(#neonGlow)"/>
  <path d="M 760,160 L 775,160 L 790,140 L 810,140" fill="none" stroke="#ffaa00" stroke-width="1.5" filter="url(#goldGlow)"/>
  <path d="M 760,210 L 780,210 L 790,190 L 810,190" fill="none" stroke="#00d4ff" stroke-width="1.5" filter="url(#cyanGlow)"/>
  <path d="M 760,260 L 775,260 L 790,240 L 810,240" fill="none" stroke="#bc13fe" stroke-width="1.5" filter="url(#neonGlow)"/>

  <g transform="translate(250, 15)">
    <rect x="0" y="0" width="280" height="42" rx="8" fill="rgba(10,5,30,0.8)" stroke="#ff00aa" stroke-width="2" filter="url(#neonGlow)"/>
    <text x="50" y="30" font-size="24" font-weight="900" fill="none" stroke="#ff00aa" stroke-width="1" text-anchor="middle" letter-spacing="2" filter="url(#strongGlow)">Debug</text>
    <text x="50" y="30" font-size="24" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="2">Debug</text>
    
    <text x="115" y="16" font-size="8" fill="#ff00aa" class="mono" letter-spacing="1">POWER</text>
<g transform="translate(155, 9)">
  ${Array.from({ length: 20 }).map((_, i) => `
    <rect
      x="${i * 4}"
      y="0"
      width="3"
      height="8"
      fill="${i < 14 ? '#ff00aa' : 'rgba(255,255,255,0.1)'}"
      filter="${i < 14 ? 'url(#neonGlow)' : 'none'}"
      opacity="${i < 14 ? '0' : '1'}"
    >
      ${
        i < 14
          ? `
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.08;0.85;1"
          dur="2s"
          begin="${i * 0.08}s"
          repeatCount="indefinite"
        />
      `
          : ''
      }
    </rect>
  `).join('')}
</g>
    <text x="245" y="16" font-size="8" fill="#ff00aa" class="mono">LEVE%</text>
    <text x="115" y="34" font-size="7" fill="rgba(255,255,255,0.6)" class="mono" letter-spacing="1">SOS5   600   0.0   10.2k   3.370nm</text>
  </g>

  <g transform="translate(560, 15)">
    <rect x="0" y="0" width="200" height="42" rx="8" fill="rgba(5,15,30,0.8)" stroke="#00d4ff" stroke-width="2" filter="url(#cyanGlow)"/>
    <text x="45" y="30" font-size="24" font-weight="900" fill="none" stroke="#00d4ff" stroke-width="1" text-anchor="middle" letter-spacing="2" filter="url(#strongGlow)">Run</text>
    <text x="45" y="30" font-size="24" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="2">Run</text>

    <text x="90" y="16" font-size="8" fill="#00d4ff" class="mono" letter-spacing="1">POWER</text>
<rect x="130" y="9" width="0" height="8" fill="#00d4ff" filter="url(#cyanGlow)">
  <animate
    attributeName="width"
    from="0"
    to="35"
    dur="1.8s"
    repeatCount="indefinite"
  />
</rect>    <rect x="167" y="9" width="25" height="8" fill="rgba(255,255,255,0.1)"/>
    <text x="175" y="16" font-size="8" fill="#00d4ff" class="mono">L56%</text>
    <text x="90" y="34" font-size="7" fill="rgba(255,255,255,0.6)" class="mono" letter-spacing="0.5">10mz 30mz 30000 1K0</text>
  </g>

  <circle cx="${GX}" cy="${GY}" r="110" fill="none" stroke="#bc13fe" stroke-width="1.5" stroke-dasharray="4,12" opacity="0.4" class="gear-ring1"/>
  <circle cx="${GX}" cy="${GY}" r="96" fill="none" stroke="#00d4ff" stroke-width="2" opacity="0.25"/>

  <g class="gear-outer">
    <path d="${outerGear}" fill="none" stroke="#ff00aa" stroke-width="3" filter="url(#strongGlow)" opacity="0.9"/>
    <path d="${outerGear}" fill="rgba(180,20,200,0.1)" stroke="none"/>
  </g>

  <g class="gear-middle">
    <path d="${middleGear}" fill="none" stroke="#00d4ff" stroke-width="2.5" filter="url(#cyanGlow)" opacity="0.9"/>
    <path d="${middleGear}" fill="rgba(0,212,255,0.1)" stroke="none"/>
  </g>

  <circle cx="${GX}" cy="${GY}" r="48" fill="#08021e" stroke="#bc13fe" stroke-width="3" filter="url(#neonGlow)"/>
  <circle cx="${GX}" cy="${GY}" r="40" fill="none" stroke="#ff00aa" stroke-width="1" stroke-dasharray="2,4" opacity="0.8"/>
  
  <path d="M${GX},${GY-45} L${GX+10},${GY-20} L${GX-5},${GY-10} L${GX},${GY}" fill="none" stroke="#00d4ff" stroke-width="1.5" filter="url(#cyanGlow)"/>
  <path d="M${GX},${GY+45} L${GX-15},${GY+20} L${GX+5},${GY+10} L${GX},${GY}" fill="none" stroke="#ff00aa" stroke-width="1.5" filter="url(#neonGlow)"/>
  <path d="M${GX-45},${GY} L${GX-20},${GY-10} L${GX-10},${GY+5} L${GX},${GY}" fill="none" stroke="#bc13fe" stroke-width="1.5" filter="url(#neonGlow)"/>

  <text class="initials-text" x="${GX}" y="${GY+16}" font-size="46" fill="transparent" stroke="#ffffff" stroke-width="2" text-anchor="middle" filter="url(#strongGlow)">${esc(initials)}</text>
  <text class="initials-text" x="${GX}" y="${GY+16}" font-size="46" fill="#ffffff" text-anchor="middle">${esc(initials)}</text>

  <g transform="translate(60, 210)" opacity="0.8">
    <path d="M 0,0 L 25,0 L 35,10 L 35,35 L 10,35 L 0,25 Z" fill="rgba(0,212,255,0.05)" stroke="#00d4ff" stroke-width="1" filter="url(#cyanGlow)"/>
    <circle cx="17" cy="17" r="8" fill="none" stroke="#00d4ff" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="45" y="15" font-size="6" fill="#00d4ff" class="mono" opacity="0.9">Elite Developer Status</text>
    <text x="45" y="25" font-size="5" fill="#00d4ff" class="mono" opacity="0.5">//////////////////</text>
  </g>

  <g transform="translate(880, 210)" opacity="0.8">
    <path d="M 0,10 L 10,0 L 35,0 L 35,25 L 25,35 L 0,35 Z" fill="rgba(188,19,254,0.05)" stroke="#bc13fe" stroke-width="1" filter="url(#neonGlow)"/>
    <path d="M 17,10 L 24,22 L 10,22 Z" fill="none" stroke="#bc13fe" stroke-width="1.5" filter="url(#neonGlow)"/>
    <text x="-10" y="15" font-size="6" fill="#bc13fe" class="mono" opacity="0.9" text-anchor="end">Pro Tier Access</text>
    <text x="-10" y="25" font-size="5" fill="#bc13fe" class="mono" opacity="0.5" text-anchor="end">\\\\\\\\\\\\\\\\\\</text>
  </g>

 <g transform="translate(520, 155)">
  
  <!-- BACK GLOW (breathing neon aura) -->
  <text
    class="name-text"
    x="0"
    y="0"
    font-size="50"
    fill="none"
    stroke="url(#nameGrad)"
    stroke-width="4"
    text-anchor="middle"
    filter="url(#strongGlow)"
    opacity="0.9"
  >
    ${esc(trunc(p.name, 20))}

    <animate
      attributeName="opacity"
      values="0.6;1;0.6"
      dur="2.5s"
      repeatCount="indefinite"
    />

    <animateTransform
      attributeName="transform"
      type="scale"
      values="1;1.03;1"
      dur="3s"
      repeatCount="indefinite"
    />
  </text>

  <!-- MAIN WHITE EDGE (flicker + draw effect) -->
  <text
    class="name-text"
    x="0"
    y="0"
    font-size="50"
    fill="none"
    stroke="#ffffff"
    stroke-width="2"
    text-anchor="middle"
  >
    ${esc(trunc(p.name, 20))}

    <animate
      attributeName="stroke-dasharray"
      from="0 500"
      to="500 0"
      dur="1.8s"
      fill="freeze"
    />

    <animate
      attributeName="opacity"
      values="0;1;0.8;1"
      dur="2s"
      repeatCount="indefinite"
    />
  </text>

  <!-- INNER SHADOW TEXT (stable depth layer) -->
  <text
    class="name-text"
    x="0"
    y="0"
    font-size="50"
    fill="rgba(30,5,50,0.6)"
    text-anchor="middle"
  >
    ${esc(trunc(p.name, 20))}
  </text>

</g>

  <text class="role-text" x="520" y="195" font-size="22" fill="#00d4ff" text-anchor="middle" letter-spacing="3" filter="url(#cyanGlow)">.${esc(p.role)}</text>

  <g transform="translate(${pillsStartX}, 225)">
    ${pillData.map(({ t, x, w }) => `
    <g transform="translate(${x},0)">
      <g stroke="rgba(188,19,254,0.3)" stroke-width="0.8">
        <line x1="5" y1="${PILL_H+4}" x2="${w-5}" y2="${PILL_H+4}"/>
        <line x1="0" y1="${PILL_H+8}" x2="${w}" y2="${PILL_H+8}"/>
        <line x1="-5" y1="${PILL_H+12}" x2="${w+5}" y2="${PILL_H+12}"/>
        <line x1="${w/2}" y1="${PILL_H+4}" x2="${w/2}" y2="${PILL_H+12}"/>
        <line x1="${w/2 - 15}" y1="${PILL_H+4}" x2="${w/2 - 20}" y2="${PILL_H+12}"/>
        <line x1="${w/2 + 15}" y1="${PILL_H+4}" x2="${w/2 + 20}" y2="${PILL_H+12}"/>
      </g>
      
      <path d="M10,0 L${w-10},0 L${w},${PILL_H/2} L${w-10},${PILL_H} L10,${PILL_H} L0,${PILL_H/2} Z" 
            fill="rgba(15,5,30,0.8)" stroke="url(#pillGrad)" stroke-width="2" filter="url(#neonGlow)"/>
      <path d="M10,0 L${w-10},0 L${w},${PILL_H/2} L${w-10},${PILL_H} L10,${PILL_H} L0,${PILL_H/2} Z" 
            fill="none" stroke="#ffaa00" stroke-width="0.5" opacity="0.5"/>
            
      <text class="pill-text" x="${w/2}" y="${PILL_H/2+5}" font-size="13" fill="#ffffff" text-anchor="middle" filter="url(#strongGlow)">${esc(t.toUpperCase())}</text>
    </g>`).join('')}
  </g>

  <text x="880" y="50" font-size="6" fill="#ffffff" class="mono" opacity="0.6" text-anchor="middle" letter-spacing="1">Elite Developer Status</text>
  <g transform="translate(850, 48)">
    ${Array.from({length: 12}).map((_, i) => `<rect x="${i*4}" y="0" width="2" height="4" fill="#ffffff" opacity="${Math.random() * 0.5 + 0.1}"/>`).join('')}
  </g>

  <g transform="translate(800, 75)">
    ${socials.map(({ icon, label, color, glow }, i) => {
      const y = i * 48
      return `
      <g transform="translate(0, ${y})">
        <path d="M 12,0 L 28,0 L 38,15 L 28,30 L 12,30 L 2,15 Z" fill="rgba(10,5,25,0.9)" stroke="${color}" stroke-width="2" filter="${glow}"/>
        
        <g transform="scale(0.55) translate(22, 14)" fill="${color}" filter="${glow}">${icon}</g>
        <g transform="scale(0.55) translate(22, 14)" fill="#ffffff">${icon}</g>

        <text class="role-text" x="50" y="19" font-size="14" fill="#ffffff" opacity="0.9" filter="${glow}" letter-spacing="1">${esc(trunc(label, 14))}</text>
      </g>`
    }).join('')}
  </g>

</svg>`
}