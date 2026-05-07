import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify App Performance Monitor',
  description: 'Monitor how each installed Shopify app affects your store page load times and Core Web Vitals. Get removal recommendations and automated alerts.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ddf7d044-22c8-44d1-976c-aee57dad4533"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
