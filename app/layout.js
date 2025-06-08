import { Inter, Dancing_Script, Great_Vibes } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
})
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
})

export const metadata = {
  title: "BIYI GBOYEGA - Wedding Photography",
  description: "Telling authentic, timeless love stories through captivating photography.",
  generator: "v0.dev",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${dancingScript.variable} ${greatVibes.variable}`}>{children}</body>
    </html>
  )
}
