import type { Metadata } from 'next'
import { Inter, Playfair_Display, Crimson_Text } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import { Toaster } from 'react-hot-toast'

import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { AuthProvider } from '@/components/AuthProvider'
import { Navigation } from '@/components/Navigation'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const crimson = Crimson_Text({ 
  subsets: ['latin'],
  variable: '--font-crimson',
  weight: ['400', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BiznesKok - Premium Investment Platform',
  description: 'Connect entrepreneurs with investors in a sophisticated business networking platform',
  keywords: ['investment', 'business', 'entrepreneurship', 'funding', 'startup'],
  authors: [{ name: 'BiznesKok' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#D4AF37',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} ${crimson.variable} font-body bg-luxury-black text-luxury-white`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <NextIntlClientProvider messages={messages} locale={locale}>
            <AuthProvider>
              <div className="min-h-screen bg-gradient-to-br from-luxury-black via-luxury-charcoal to-luxury-black">
                <Navigation />
                <main className="relative z-10">
                  {children}
                </main>
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 4000,
                    className: 'bg-luxury-charcoal border border-luxury-gold text-luxury-white',
                    success: {
                      iconTheme: {
                        primary: '#D4AF37',
                        secondary: '#0A0A0A',
                      },
                    },
                    error: {
                      iconTheme: {
                        primary: '#EF4444',
                        secondary: '#FFFFFF',
                      },
                    },
                  }}
                />
              </div>
            </AuthProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}