// Generates an SVG card for GitHub README embedding.
// Supports themes: anime, cyber, neon, kawaii

import { animeCard } from '@/lib/themes/anime'
import { cyberCard } from '@/lib/themes/cyber'
import { kawaiiCard } from '@/lib/themes/kawaii'
import { neonCard } from '@/lib/themes/neon'
import { toInitials } from '@/lib/svg/utils'

export type Theme = 'anime' | 'cyber' | 'neon' | 'kawaii'

export interface CardParams {
  name: string
  initials?: string
  role?: string
  tags?: string[]
  github?: string
  twitter?: string
  linkedin?: string
  discord?: string
  theme?: Theme
}

export function generateCard(params: CardParams): string {
  const name = params.name || 'Your Name'
  const p: Required<CardParams> = {
    name,
    initials: params.initials || toInitials(name || 'YN'),
    role: params.role || 'Open Source Contributor',
    tags: params.tags || ['React', 'TypeScript', 'Node.js', 'Open Source'],
    github: params.github || '',
    twitter: params.twitter || '',
    linkedin: params.linkedin || '',
    discord: params.discord || '',
    theme: params.theme || 'anime',
  }

  switch (p.theme) {
    case 'cyber':
      return cyberCard(p)
    case 'neon':
      return neonCard(p)
    case 'kawaii':
      return kawaiiCard(p)
    case 'anime':
    default:
      return animeCard(p)
  }
}
