import './globals.css'

export const metadata = {
  title: 'IIE MSA Student Hub',
  description: 'A centralized platform for students to access resources, campus information, and academic tools',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
