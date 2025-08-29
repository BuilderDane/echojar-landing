import { notFound } from 'next/navigation'
import { isValidLocale, type Locale } from '@/lib/i18n'

interface LocaleLayoutProps {
  children: React.ReactNode
  params: { locale: string }
}

export default function LocaleLayout({ children, params }: LocaleLayoutProps) {
  if (!isValidLocale(params.locale)) {
    notFound()
  }

  return <>{children}</>
}