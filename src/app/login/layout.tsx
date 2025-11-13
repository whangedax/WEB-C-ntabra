// src/app/login/layout.tsx
import React from 'react';
import "../globals.css";


export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
