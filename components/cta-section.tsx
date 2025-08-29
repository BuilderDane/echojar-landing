'use client'

import { Button } from "@/components/ui/button"
import { translations, type Locale } from "@/lib/i18n"

interface CTASectionProps {
  locale: Locale
}

export default function CTASection({ locale }: CTASectionProps) {
  const t = translations[locale].cta

  return (
    <section className="py-24 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
      <div className="container px-4 mx-auto text-center">
        <div className="max-w-4xl mx-auto text-white space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            {t.title}
          </h2>
          <p className="text-xl md:text-2xl opacity-90 mb-8">
            {t.description}
          </p>
          
          <div className="flex justify-center">
            <Button 
              size="lg"
              className="text-xl px-12 py-8 bg-white text-purple-600 hover:bg-gray-100 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 font-bold"
            >
              {t.button}
            </Button>
          </div>

          <div className="pt-8 opacity-75">
            <p className="text-lg">
              {locale === 'en' 
                ? 'Available on iOS • Coming soon to Android' 
                : '现已登录 iOS • Android 版本即将推出'
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}