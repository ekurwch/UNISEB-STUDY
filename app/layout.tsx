import './globals.css'
import React from 'react'

export const metadata = {
  title: 'UNISEB Study Hub',
  description: 'Global Academic Excellence',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body style={{ 
        margin: 0, 
        padding: 0, 
        backgroundColor: '#050b16', 
        color: '#ffffff',
        fontFamily: 'serif' 
      }}>
        {children}
      </body>
    </html>
  )
}