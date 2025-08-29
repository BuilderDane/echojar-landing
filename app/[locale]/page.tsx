import { type Locale } from '@/lib/i18n'
import HeroSection from '@/components/hero-section'
import FeaturesSection from '@/components/features-section'
import AccessibilitySection from '@/components/accessibility-section'
import CTASection from '@/components/cta-section'
import Footer from '@/components/footer'

interface HomePageProps {
  params: { locale: Locale }
}

export default function HomePage({ params }: HomePageProps) {
  return (
    <main>
      <HeroSection locale={params.locale} />
      <FeaturesSection locale={params.locale} />
      <AccessibilitySection locale={params.locale} />
      <CTASection locale={params.locale} />
      <Footer locale={params.locale} />
    </main>
  )
}