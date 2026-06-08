import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Changelog Tracker — Track Breaking Changes Across Your API Dependencies',
  description: 'Monitor API changelogs, deprecation notices, and breaking changes for all your dependencies. Get real-time alerts via email or webhook before they break your app.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7f38f7b7-84d8-4c9a-ad0b-87c0776490f2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
