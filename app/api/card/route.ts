// app/api/card/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { generateCard, Theme } from '@/lib/generateCard'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)

  const name     = searchParams.get('name')     || 'Your Name'
  const initials = searchParams.get('initials') || ''
  const role     = searchParams.get('role')     || searchParams.get('roles')?.split(',')[0] || 'Open Source Contributor'
  const tagsRaw  = searchParams.get('tags')     || 'React,TypeScript,Node.js,Open Source'
  const github   = searchParams.get('github')   || ''
  const twitter  = searchParams.get('twitter')  || ''
  const linkedin = searchParams.get('linkedin') || ''
  const discord  = searchParams.get('discord')  || ''
  const themeRaw = (searchParams.get('theme') || 'anime').toLowerCase() as Theme

  const validThemes: Theme[] = ['anime', 'cyber', 'neon', 'kawaii']
  const theme = validThemes.includes(themeRaw) ? themeRaw : 'anime'

  const tags = tagsRaw
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .slice(0, 6)

  const svg = generateCard({ name, initials, role, tags, github, twitter, linkedin, discord, theme })

  return new NextResponse(svg, {
  status: 200,
  headers: {
    'Content-Type': 'image/svg+xml; charset=utf-8',

    // disable caching
    'Cache-Control':
      'no-store, no-cache, must-revalidate, proxy-revalidate',

    Pragma: 'no-cache',
    Expires: '0',

    'Access-Control-Allow-Origin': '*',
  },
})
}
