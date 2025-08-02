import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EXABYTE E-BOOK",
  description:
    "Aprenda  sobre tecnologia com exercicios práticos da Exabyte. E-book completo, projetos reais e dicas de boas práticas. Educação tecnológica acessível - um bit de cada vez.",
  keywords:
    "Python, programação, e-book, exercícios, Exabyte, curso Python, aprender programação, Python básico, Python intermediário",
  authors: [{ name: "Exabyte" }],
  creator: "Exabyte",
  publisher: "Exabyte",
  icons: {
    icon: "/images/exabyte-logo.png",
    shortcut: "/images/exabyte-logo.png",
    apple: "/images/exabyte-logo.png",
  },
  openGraph: {
    title: "EXABYTE E-BOOK",
    description: "Domine a tecnologia com 50 exercícios práticos. Download imediato após a compra!",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/exabyte-logo.png",
        width: 1200,
        height: 630,
        alt: "Exabyte E-book Python Essencial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EXABYTE E-BOOK",
    description: "Aprenda sobre tecnologia 50 exercícios práticos. E-book completo da Exabyte.",
    images: ["/images/exabyte-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/images/exabyte-logo.png" type="image/png" />
        <link rel="shortcut icon" href="/images/exabyte-logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/exabyte-logo.png" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
