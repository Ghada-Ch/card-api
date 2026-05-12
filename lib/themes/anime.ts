import type { CardParams } from '@/lib/generateCard'
import { esc, generateStars, toInitials, trunc, userFromUrl } from '@/lib/svg/utils'
import { discordIcon, githubIcon, linkedinIcon, twitterIcon } from '@/lib/svg/icons'

export function animeCard(p: Required<CardParams>): string {
  const tags = p.tags.slice(0, 4)
  const initials = (p.initials || toInitials(p.name) || 'YN').toUpperCase()
  const firstInitial = initials.slice(0, 1) || 'Y'
  const secondInitial = initials.slice(1, 2) || (firstInitial === 'Y' ? 'N' : firstInitial)

  const PILL_H = 34
  const PILL_GAP = 9

  function pillWidth(t: string) {
    return Math.max(66, t.toUpperCase().length * 8 + 30)
  }

  let pillX = 0
  const pillData = tags.map(t => {
    const w = pillWidth(t)
    const x = pillX
    pillX += w + PILL_GAP
    return { t, x, w }
  })

const socials = [
  p.github?.trim() && {
    key: 'github',
    icon: githubIcon,
    label: userFromUrl(p.github),
    color: '#ffe3b0',
    href: p.github.startsWith('http')
      ? p.github
      : `https://github.com/${p.github}`,
  },

  p.twitter?.trim() && {
    key: 'twitter',
    icon: twitterIcon,
    label: userFromUrl(p.twitter),
    color: '#b8efff',
    href: p.twitter.startsWith('http')
      ? p.twitter
      : `https://twitter.com/${p.twitter}`,
  },

  p.linkedin?.trim() && {
    key: 'linkedin',
    icon: linkedinIcon,
    label: userFromUrl(p.linkedin),
    color: '#d8c8ff',
    href: p.linkedin.startsWith('http')
      ? p.linkedin
      : `https://linkedin.com/in/${p.linkedin}`,
  },

  p.discord?.trim() && {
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

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="960" height="274" viewBox="0 0 960 274" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      text { font-family: 'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; }
      .name-text { font-weight: 900; letter-spacing: -0.5px; }
      .role-text { font-weight: 400; letter-spacing: 0.2px; }
      .pill-text { font-family: 'Rajdhani', 'Segoe UI', Arial, sans-serif; font-weight: 700; letter-spacing: 1.8px; }
      .yn-text { font-weight: 900; }
      .soc-text { font-family: 'Rajdhani', 'Segoe UI', Arial, sans-serif; font-weight: 600; letter-spacing: 0.3px; }
      .kanji { font-family: 'Noto Sans JP', 'Yu Gothic', 'MS Gothic', sans-serif; font-weight: 700; }

      .star {
        animation: twinkle 2.5s infinite ease-in-out;
        transform-origin: center;
      }

      @keyframes glitch {
        0%, 85%, 100% { transform: translate(0); clip-path: none; text-shadow: none; }
        86% { transform: translate(2px, -1px); clip-path: polygon(0 15%,100% 15%,100% 38%,0 38%); text-shadow: -2px 0 #ff00ff, 2px 0 #00ffff; }
        88% { transform: translate(-2px, 1px); clip-path: polygon(0 58%,100% 58%,100% 80%,0 80%); }
        90% { transform: translate(1px, 0); clip-path: none; text-shadow: none; }
      }

      .glitch {
        animation: glitch 2.8s infinite;
      }

      @keyframes twinkle {
        0%, 100% { opacity: 0.15; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.4); }
      }
    </style>

    <clipPath id="animeCardClip">
      <rect x="3" y="3" width="954" height="268" rx="12" ry="12"/>
    </clipPath>

    <linearGradient id="animeBorderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00eeff"/>
      <stop offset="18%" stop-color="#0088ff"/>
      <stop offset="48%" stop-color="#7700ff"/>
      <stop offset="72%" stop-color="#bb00ff"/>
      <stop offset="100%" stop-color="#00eeff"/>
    </linearGradient>

    <radialGradient id="animeNebMain" cx="38%" cy="50%" r="44%" fx="38%" fy="50%">
      <stop offset="0%" stop-color="#6e28d2" stop-opacity="0.60"/>
      <stop offset="35%" stop-color="#5014aa" stop-opacity="0.35"/>
      <stop offset="70%" stop-color="#23045d" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="animeNebRight" cx="72%" cy="48%" r="38%" fx="72%" fy="48%">
      <stop offset="0%" stop-color="#3c148c" stop-opacity="0.45"/>
      <stop offset="65%" stop-color="#1b063f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="animeNebLeft" cx="17%" cy="50%" r="22%" fx="17%" fy="50%">
      <stop offset="0%" stop-color="#6428c8" stop-opacity="0.40"/>
      <stop offset="60%" stop-color="#260666" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="animeBaseBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0c0820"/>
      <stop offset="40%" stop-color="#100c28"/>
      <stop offset="70%" stop-color="#0b0720"/>
      <stop offset="100%" stop-color="#080518"/>
    </linearGradient>

    <radialGradient id="animeEmblemBg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#1c0c40"/>
      <stop offset="70%" stop-color="#100828"/>
      <stop offset="100%" stop-color="#08041a"/>
    </radialGradient>

    <linearGradient id="animeBladeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2a3848"/>
      <stop offset="28%" stop-color="#b8c8d8"/>
      <stop offset="50%" stop-color="#eef6ff"/>
      <stop offset="72%" stop-color="#70b8d8"/>
      <stop offset="100%" stop-color="#1878a8"/>
    </linearGradient>
    <linearGradient id="animeGripGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#080c14"/>
      <stop offset="45%" stop-color="#18202e"/>
      <stop offset="100%" stop-color="#080c14"/>
    </linearGradient>
    <linearGradient id="animePommelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3a5060"/>
      <stop offset="50%" stop-color="#1e3040"/>
      <stop offset="100%" stop-color="#0e1a24"/>
    </linearGradient>

    <filter id="animeOuterGlow" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="animeGlow1" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="1.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="animeGlow2" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="2.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="animeGlow3" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="animeSoftGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="8" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="animeEdgeGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="0.8" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <linearGradient id="slashGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00e5ff" stop-opacity="0"/>
      <stop offset="50%" stop-color="#00e5ff" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#b300ff" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect x="0" y="0" width="960" height="274" rx="14" ry="14" fill="url(#animeBorderGrad)"/>
  <rect x="3" y="3" width="954" height="268" rx="12" ry="12" fill="none"
        stroke="rgba(0,220,255,0.65)" stroke-width="5" filter="url(#animeOuterGlow)"/>

  <g clip-path="url(#animeCardClip)">
    <rect x="3" y="3" width="954" height="268" rx="12" ry="12" fill="url(#animeBaseBg)"/>
    <rect x="3" y="3" width="954" height="268" rx="12" ry="12" fill="url(#animeNebMain)"/>
    <rect x="3" y="3" width="954" height="268" rx="12" ry="12" fill="url(#animeNebRight)"/>
    <rect x="3" y="3" width="954" height="268" rx="12" ry="12" fill="url(#animeNebLeft)"/>

    ${generateStars(280)}

    <line x1="90" y1="8" x2="90" y2="266" stroke="rgba(0,200,255,0.14)" stroke-width="1" stroke-dasharray="4,6"/>
    <g stroke="rgba(0,200,255,0.55)" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M90 64 L126 64 L146 84"/>
      <path d="M90 210 L128 210 L148 190"/>
      <path d="M54 26 L54 56 L36 74"/>
      <path d="M54 250 L54 220 L36 202"/>
      <path d="M54 138 L32 138"/>
    </g>
    <circle cx="90" cy="64" r="2.8" fill="rgba(0,230,255,0.9)" filter="url(#animeGlow1)"/>
    <circle cx="90" cy="210" r="2.8" fill="rgba(0,230,255,0.9)" filter="url(#animeGlow1)"/>
    <circle cx="54" cy="138" r="2" fill="rgba(0,200,255,0.7)" filter="url(#animeGlow1)"/>

    <line x1="755" y1="8" x2="755" y2="266" stroke="rgba(0,200,255,0.14)" stroke-width="1" stroke-dasharray="4,6"/>
    <g stroke="rgba(0,200,255,0.55)" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M755 64 L719 64 L699 84"/>
      <path d="M755 210 L717 210 L697 190"/>
      <path d="M791 26 L791 56 L809 74"/>
      <path d="M791 250 L791 220 L809 202"/>
      <path d="M755 138 L779 138"/>
    </g>
    <circle cx="755" cy="64" r="2.8" fill="rgba(0,230,255,0.9)" filter="url(#animeGlow1)"/>
    <circle cx="755" cy="210" r="2.8" fill="rgba(0,230,255,0.9)" filter="url(#animeGlow1)"/>
    <circle cx="755" cy="138" r="2" fill="rgba(0,200,255,0.7)" filter="url(#animeGlow1)"/>

    <text class="kanji" x="26" y="46" font-size="18" fill="rgba(155,100,255,0.58)">&#x5149;</text>
    <text class="kanji" x="26" y="147" font-size="18" fill="rgba(155,100,255,0.48)">&#x5149;</text>
    <text class="kanji" x="26" y="254" font-size="18" fill="rgba(155,100,255,0.58)">&#x5149;</text>
    <text class="kanji" x="110" y="36" font-size="17" fill="rgba(145,90,240,0.42)">&#x5922;</text>
    <text class="kanji" x="177" y="48" font-size="17" fill="rgba(145,90,240,0.36)">&#x5F71;</text>
    <text class="kanji" x="402" y="32" font-size="17" fill="rgba(155,100,255,0.46)">&#x5203;</text>
    <text class="kanji" x="550" y="36" font-size="16" fill="rgba(155,100,255,0.42)">&#x9B42;</text>
    <text class="kanji" x="632" y="54" font-size="16" fill="rgba(155,100,255,0.38)">&#x96F7;</text>
    <text class="kanji" x="870" y="52" font-size="17" fill="rgba(155,100,255,0.48)">&#x8AA0;</text>
    <text class="kanji" x="870" y="146" font-size="17" fill="rgba(155,100,255,0.40)">&#x96F7;</text>
    <text class="kanji" x="870" y="240" font-size="17" fill="rgba(155,100,255,0.48)">&#x5F71;</text>
    <text class="kanji" x="185" y="260" font-size="16" fill="rgba(145,90,240,0.34)">&#x8AA0;</text>
    <text class="kanji" x="292" y="266" font-size="16" fill="rgba(145,90,240,0.32)">&#x865A;</text>
    <text class="kanji" x="402" y="264" font-size="16" fill="rgba(145,90,240,0.36)">&#x96F7;</text>
    <text class="kanji" x="622" y="262" font-size="16" fill="rgba(145,90,240,0.32)">&#x865A;</text>
    <text class="kanji" x="702" y="262" font-size="16" fill="rgba(145,90,240,0.34)">&#x8AA0;</text>
    <text class="kanji" x="240" y="202" font-size="15" fill="rgba(140,85,230,0.25)">&#x865A;</text>
    <text class="kanji" x="258" y="234" font-size="15" fill="rgba(140,85,230,0.22)">&#x8AA0;</text>

    <g transform="translate(600,137)" opacity="0.40">
      <circle r="125" fill="none" stroke="rgba(150,90,255,0.50)" stroke-width="1.4" filter="url(#animeGlow1)"/>
      <g stroke="rgba(150,90,255,0.60)" stroke-width="1.6">
        <line x1="0" y1="-125" x2="0" y2="-112"/>
        <line x1="0" y1="112" x2="0" y2="125"/>
        <line x1="-125" y1="0" x2="-112" y2="0"/>
        <line x1="112" y1="0" x2="125" y2="0"/>
        <line x1="-88" y1="-88" x2="-80" y2="-80"/>
        <line x1="80" y1="-80" x2="88" y2="-88"/>
        <line x1="-88" y1="88" x2="-80" y2="80"/>
        <line x1="80" y1="80" x2="88" y2="88"/>
      </g>
      <circle cx="0" cy="-125" r="2.5" fill="rgba(200,160,255,0.65)" filter="url(#animeGlow1)"/>
      <circle cx="0" cy="125" r="2.5" fill="rgba(200,160,255,0.65)" filter="url(#animeGlow1)"/>
      <circle cx="-125" cy="0" r="2.5" fill="rgba(200,160,255,0.65)" filter="url(#animeGlow1)"/>
      <circle cx="125" cy="0" r="2.5" fill="rgba(200,160,255,0.65)" filter="url(#animeGlow1)"/>
      <circle r="106" fill="none" stroke="rgba(130,75,240,0.38)" stroke-width="1" stroke-dasharray="6,3"/>
      <circle r="88" fill="none" stroke="rgba(145,85,250,0.50)" stroke-width="1.3" filter="url(#animeGlow1)"/>
      <circle r="70" fill="none" stroke="rgba(135,80,240,0.40)" stroke-width="1" stroke-dasharray="4,3"/>
      <circle r="52" fill="none" stroke="rgba(150,90,255,0.45)" stroke-width="1.2"/>
      <circle r="34" fill="none" stroke="rgba(140,82,245,0.40)" stroke-width="1" stroke-dasharray="3,3"/>
      <circle r="18" fill="none" stroke="rgba(150,90,255,0.35)" stroke-width="1"/>
      <line x1="0" y1="-125" x2="0" y2="125" stroke="rgba(120,70,220,0.22)" stroke-width="0.8"/>
      <line x1="-125" y1="0" x2="125" y2="0" stroke="rgba(120,70,220,0.22)" stroke-width="0.8"/>
      <line x1="-88" y1="-88" x2="88" y2="88" stroke="rgba(120,70,220,0.18)" stroke-width="0.8"/>
      <line x1="88" y1="-88" x2="-88" y2="88" stroke="rgba(120,70,220,0.18)" stroke-width="0.8"/>
      <polygon points="0,-88 62,-62 88,0 62,62 0,88 -62,62 -88,0 -62,-62"
               fill="none" stroke="rgba(130,78,235,0.28)" stroke-width="0.9"/>
      <polygon points="0,-70 60,35 -60,35"
               fill="none" stroke="rgba(128,76,230,0.22)" stroke-width="0.8"/>
      <text class="kanji" x="-11" y="10" font-size="23" fill="rgba(210,165,255,0.75)" filter="url(#animeGlow1)">&#x5922;</text>
      <text class="kanji" x="-102" y="8" font-size="14" fill="rgba(190,145,255,0.52)">&#x5FC3;</text>
      <text class="kanji" x="-9" y="102" font-size="14" fill="rgba(190,145,255,0.48)">&#x8AA0;</text>
      <text class="kanji" x="56" y="68" font-size="13" fill="rgba(185,140,250,0.42)">&#x865A;</text>
      <text class="kanji" x="-8" y="-96" font-size="13" fill="rgba(185,140,250,0.42)">&#x5203;</text>
      <text class="kanji" x="92" y="-52" font-size="13" fill="rgba(185,140,250,0.40)">&#x9B42;</text>
      <text class="kanji" x="92" y="64" font-size="13" fill="rgba(185,140,250,0.40)">&#x96F7;</text>
      <text class="kanji" x="-108" y="-50" font-size="13" fill="rgba(185,140,250,0.38)">&#x5149;</text>
    </g>

    <g transform="translate(721,210)" opacity="0.25">
      <circle r="40" fill="none" stroke="rgba(145,85,255,0.55)" stroke-width="1.1"/>
      <circle r="30" fill="none" stroke="rgba(135,78,240,0.40)" stroke-width="0.8" stroke-dasharray="3,2"/>
      <line x1="-40" y1="0" x2="40" y2="0" stroke="rgba(130,75,230,0.25)" stroke-width="0.7"/>
      <line x1="0" y1="-40" x2="0" y2="40" stroke="rgba(130,75,230,0.25)" stroke-width="0.7"/>
    </g>

    <circle cx="149" cy="137" r="72" fill="rgba(100,40,200,0.18)" filter="url(#animeSoftGlow)"/>
    <circle cx="149" cy="137" r="62" fill="url(#animeEmblemBg)"/>
    <circle cx="149" cy="137" r="64" fill="none" stroke="rgba(0,200,255,0.35)" stroke-width="7" filter="url(#animeGlow3)"/>
    <circle cx="149" cy="137" r="64" fill="none" stroke="rgba(255, 0, 212, 0.88)" stroke-width="1.8"/>
    <g stroke="rgba(255, 217, 0, 0.75)" stroke-width="1.6">
      <line x1="149" y1="73" x2="149" y2="84"/>
      <line x1="149" y1="190" x2="149" y2="201"/>
      <line x1="85" y1="137" x2="96" y2="137"/>
      <line x1="202" y1="137" x2="213" y2="137"/>
      <line x1="104" y1="92" x2="112" y2="100"/>
      <line x1="186" y1="174" x2="194" y2="182"/>
      <line x1="194" y1="92" x2="186" y2="100"/>
      <line x1="104" y1="182" x2="112" y2="174"/>
    </g>
    <circle cx="149" cy="137" r="54" fill="none" stroke="rgba(165,85,255,0.85)" stroke-width="1.6" filter="url(#animeGlow2)"/>
    <circle cx="149" cy="137" r="43" fill="none" stroke="rgba(190,110,255,0.55)" stroke-width="1.1" stroke-dasharray="4,3.5"/>
    <circle cx="149" cy="137" r="30" fill="none" stroke="rgba(175,95,255,0.40)" stroke-width="1"/>

    <g>
      <animateTransform
        attributeName="transform"
        type="translate"
        from="0 0"
        to="-10 0"
        dur="0.8s"
        begin="0s;slashAnim.end+3s"
        fill="freeze"
      />
      <text class="yn-text" x="125" y="153" font-size="38" fill="#e8eeff" filter="url(#animeGlow2)">${esc(firstInitial)}</text>
    </g>

    <!-- ═══════════════════ SWORD ═══════════════════ -->
    <g>
      <path
        d="M60 40 Q120 10 170 120"
        fill="none"
        stroke="url(#slashGrad)"
        stroke-width="6"
        opacity="0"
      >
        <animate
          id="slashAnim"
          attributeName="opacity"
          from="0"
          to="0.9"
          dur="0.2s"
          begin="0s;slashAnim.end+3s"
          fill="freeze"
        />
        <animate
          attributeName="opacity"
          from="0.9"
          to="0"
          dur="0.4s"
          begin="0s;slashAnim.end+3s"
          fill="freeze"
        />
      </path>

      <g transform="translate(105,-104) rotate(-25 44 120)">
        <animateTransform
          attributeName="transform"
          type="translate"
          from="105 -140"
          to="105 0"
          dur="0.7s"
          begin="0s;slashAnim.end+3s"
          fill="freeze"
          calcMode="ease-out"
        />
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="-25 44 120"
          to="0 44 120"
          dur="0.7s"
          begin="0s;slashAnim.end+3s"
          fill="freeze"
          additive="sum"
          calcMode="ease-out"
        />

        <ellipse cx="44" cy="15" rx="8" ry="6" fill="url(#animePommelGrad)" stroke="#4a7090" stroke-width="0.9"/>
        <ellipse cx="44" cy="15" rx="5" ry="3.5" fill="#0e1c2c" stroke="#2a5070" stroke-width="0.6"/>
        <ellipse cx="44" cy="15" rx="8" ry="6" fill="none" stroke="rgba(80,160,220,0.3)" stroke-width="2.5" filter="url(#animeGlow2)"/>

        <rect x="40.5" y="21" width="10" height="68" fill="url(#animeGripGrad)" rx="1"/>
        <g stroke="rgba(60,90,120,0.8)" stroke-width="0.9" fill="none">
          <path d="M40.5 27 L44 31 L47.5 27"/>
          <path d="M40.5 37 L44 41 L47.5 37"/>
          <path d="M40.5 47 L44 51 L47.5 47"/>
          <path d="M40.5 57 L44 61 L47.5 57"/>
          <path d="M40.5 67 L44 71 L47.5 67"/>
          <path d="M40.5 77 L44 81 L47.5 77"/>
        </g>
        <line x1="40.5" y1="21" x2="40.5" y2="89" stroke="rgba(40,70,100,0.5)" stroke-width="0.6"/>
        <line x1="47.5" y1="21" x2="47.5" y2="89" stroke="rgba(40,70,100,0.5)" stroke-width="0.6"/>

        <rect x="39" y="87" width="10" height="6" fill="#dfaa1a" stroke="#3a6080" stroke-width="0.7" rx="0.5"/>
        <ellipse cx="44" cy="99" rx="17" ry="5.5" fill="url(#animePommelGrad)" stroke="rgba(0,190,255,0.85)" stroke-width="1.5" filter="url(#animeGlow2)"/>
        <ellipse cx="44" cy="99" rx="17" ry="5.5" fill="none" stroke="rgba(0,220,255,0.45)" stroke-width="4" filter="url(#animeGlow2)"/>
        <ellipse cx="44" cy="99" rx="9" ry="2.8" fill="#0a1420" stroke="rgba(0,160,220,0.5)" stroke-width="0.7"/>
        <path d="M27 99 Q31 94 35 99 Q31 104 27 99" fill="rgba(0,160,220,0.25)" stroke="rgba(0,200,255,0.55)" stroke-width="0.6"/>
        <path d="M61 99 Q57 94 53 99 Q57 104 61 99" fill="rgba(0,160,220,0.25)" stroke="rgba(0,200,255,0.55)" stroke-width="0.6"/>

        <rect x="39" y="100" width="10" height="11" fill="#dfaa1a" stroke="#3a6878" stroke-width="0.5"/>
        <path d="M41.5 111 L41.5 256 L44 273 L46.5 256 L46.5 111 Z" fill="url(#animeBladeGrad)"/>
        <line x1="44" y1="111" x2="44" y2="260" stroke="rgba(0,0,0,0.3)" stroke-width="0.8"/>
        <line x1="41.5" y1="111" x2="41.5" y2="256" stroke="rgba(80,130,180,0.4)" stroke-width="0.6"/>
        <path d="M46.5 111 L46.5 256 L44 273" stroke="rgba(200,240,255,0.88)" stroke-width="0.9" fill="none" filter="url(#animeEdgeGlow)"/>
        <path d="M46 111 L46 256 L44 271" stroke="rgba(100,195,255,0.45)" stroke-width="0.5" fill="none"/>
        <path d="M41.5 111 L41.5 256 L44 273 L46.5 256 L46.5 111 Z"
              fill="none" stroke="rgba(80,180,255,0.1)" stroke-width="5" filter="url(#animeGlow2)"/>
      </g>
    </g>
    <!-- ═══════════════════ End SWORD ═══════════════════ -->

    <g>
      <animateTransform
        attributeName="transform"
        type="translate"
        from="0 0"
        to="+10 0"
        dur="0.8s"
        begin="0s;slashAnim.end+3s"
        fill="freeze"
      />
      <text class="yn-text" x="146" y="153" font-size="38" fill="#e8eeff" filter="url(#animeGlow2)">${esc(secondInitial)}</text>
    </g>

    <text class="name-text glitch" x="232" y="116" font-size="44" fill="#eef2ff" filter="url(#animeGlow1)">${esc(trunc(p.name, 22))}</text>
    <text class="role-text" x="232" y="142" font-size="15" fill="#8fa8c8">${esc(trunc(p.role, 40))}</text>

    <g transform="translate(232,157)">
      ${pillData
        .map(
          ({ t, x, w }) => `
      <g transform="translate(${x},0)">
        <path d="M10,0 L${w - 10},0 L${w},${PILL_H / 2} L${w - 10},${PILL_H} L10,${PILL_H} L0,${PILL_H / 2} Z"
              fill="rgba(20,10,40,0.75)"
              stroke="rgba(120,200,255,0.35)"
              stroke-width="1.2"
              filter="url(#animeGlow2)"/>

        <path d="M12,3 L${w - 12},3 L${w - 2},${PILL_H / 2} L${w - 12},${PILL_H - 3} L12,${PILL_H - 3} L2,${PILL_H / 2} Z"
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(180,240,255,0.18)"
              stroke-width="0.6"/>

        <line x1="${w * 0.15}" y1="2" x2="${w * 0.85}" y2="2"
              stroke="rgba(0,220,255,0.9)"
              stroke-width="1.4"
              filter="url(#animeGlow1)"/>

        <line x1="${w * 0.15}" y1="${PILL_H - 2}" x2="${w * 0.85}" y2="${PILL_H - 2}"
              stroke="rgba(180,120,255,0.7)"
              stroke-width="1"
              opacity="0.8"/>

        <path d="M5,2 L${w * 0.6},2 L${w - 8},${PILL_H - 2} L${w * 0.3},${PILL_H - 2} Z"
              fill="rgba(255,255,255,0.03)"/>

        <text class="pill-text"
              x="${w / 2}"
              y="${PILL_H / 2 + 4}"
              font-size="11"
              fill="#d6f3ff"
              text-anchor="middle"
              letter-spacing="2.2"
              filter="url(#animeGlow1)">
          ${esc(t.toUpperCase())}
        </text>
      </g>`
        )
        .join('')}
    </g>

    ${(() => {
      const SOCIAL_HEIGHT = 38
      const startY = 120 - ((socials.length - 1) * SOCIAL_HEIGHT) / 2

      return socials
        .map(({ key, icon, label, href }, i) => {
          const y = startY + i * SOCIAL_HEIGHT

          const iconColors: Record<string, { bg: string; border: string; shadow: string }> = {
            github: { bg: '#161b22', border: 'rgba(200,210,255,0.22)', shadow: 'none' },
            twitter: { bg: '#000000', border: 'rgba(255,255,255,0.20)', shadow: 'none' },
            linkedin: { bg: '#0a66c2', border: 'rgba(0,150,230,0.45)', shadow: 'rgba(0,100,200,0.30)' },
            discord: { bg: '#5865f2', border: 'rgba(110,120,255,0.50)', shadow: 'rgba(88,101,242,0.35)' },
          }

          const ic = iconColors[key]
          const sizedIcon = icon.replace('width="32" height="32"', 'width="18" height="18"')

          return `
          <a href="${esc(href)}" target="_blank" rel="noopener noreferrer">
            <g cursor="pointer">
              <rect x="775" y="${y}" width="32" height="32" rx="7" fill="${ic.bg}" stroke="${ic.border}" stroke-width="1"/>
              ${
                ic.shadow === 'none'
                  ? ''
                  : `<rect x="775" y="${y}" width="32" height="32" rx="7" fill="none" stroke="${ic.shadow}" stroke-width="3" filter="url(#animeGlow1)"/>`
              }
              <g transform="translate(782,${y + 7})">${sizedIcon}</g>
              <text class="soc-text" x="815" y="${y + 20}" font-size="16" fill="#c0d0e4">${esc(trunc(label, 12))}</text>
            </g>
          </a>`
        })
        .join('')
    })()}
  </g>
</svg>`
}