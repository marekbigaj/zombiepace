import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Header } from '@/components/ui/Header'
import { StoreProvider } from '@/store/StoreProvider'
import '../globals.css'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'Metadata' })
  return {
    title: {
      default: t('title'),
      template: `%s | ZombiePace`,
    },
    description: t('description'),
  }
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <StoreProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <footer className="mt-16 border-t border-gray-200 bg-white">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <p>
                  © {new Date().getFullYear()}{' '}
                  <span className="font-semibold text-gray-700">ZombiePace</span>
                </p>
                <p className="text-xs">
                  Built with <span className="text-orange-500">♥</span> and muscle pain
                </p>
              </div>
            </footer>
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
