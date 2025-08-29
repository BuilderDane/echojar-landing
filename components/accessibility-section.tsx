'use client'

import { Card, CardContent } from "@/components/ui/card"
import { translations, type Locale } from "@/lib/i18n"
import { Check } from "lucide-react"

interface AccessibilitySectionProps {
  locale: Locale
}

export default function AccessibilitySection({ locale }: AccessibilitySectionProps) {
  const t = translations[locale].accessibility

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  {t.title}
                </h2>
                <p className="text-2xl text-purple-600 font-medium mb-6">
                  {t.subtitle}
                </p>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {t.description}
                </p>
              </div>

              <div className="space-y-4">
                {t.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mt-1">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-12 text-center text-white">
                    <div className="w-24 h-24 bg-white bg-opacity-20 rounded-3xl flex items-center justify-center mx-auto mb-8">
                      <span className="text-4xl">♿</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      {locale === 'en' ? 'Accessibility First' : '无障碍优先'}
                    </h3>
                    <p className="text-lg opacity-90">
                      {locale === 'en' 
                        ? 'Designed with accessibility at its core, not as an afterthought.' 
                        : '从设计之初就将无障碍作为核心理念，而非后续补充。'
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}