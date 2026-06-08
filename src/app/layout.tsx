import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'Artistry Lab — The Operating System for Artist Development',
  description: 'AI-powered education and artist development platform for vocal academies, music schools, and independent singers.',
  keywords: 'vocal training, singing lessons, artist development, music education, vocal academy',
  openGraph: {
    title: 'Artistry Lab',
    description: 'The Operating System for Artist Development',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-space text-white font-body antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  )
}
