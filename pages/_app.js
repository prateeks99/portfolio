import '../styles/globals.css'
import { Archivo, JetBrains_Mono } from 'next/font/google'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
})

function MyApp({ Component, pageProps }) {
  return (
    <div className={`${archivo.variable} ${mono.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}

export default MyApp
