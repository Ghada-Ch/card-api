import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GitHub Card API',
  description: 'Generate beautiful SVG cards for your GitHub README',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#0d0f1a' }}>
        {children}
      </body>
    </html>
  )
}
