'use client'

import { Card, CardContent } from "@/components/ui/card"
import { translations, type Locale } from "@/lib/i18n"
import { Mic, Sparkles, Eye } from "lucide-react"

interface FeaturesSectionProps {
  locale: Locale
}

export default function FeaturesSection({ locale }: FeaturesSectionProps) {
  const t = translations[locale].features

  const features = [
    {
      icon: <Mic className="w-12 h-12 text-white" />,
      title: t.voice.title,
      description: t.voice.description,
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: <Sparkles className="w-12 h-12 text-white" />,
      title: t.happiness.title,
      description: t.happiness.description,
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Eye className="w-12 h-12 text-white" />,
      title: t.accessibility.title,
      description: t.accessibility.description,
      gradient: "from-purple-500 to-indigo-500"
    }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-3xl overflow-hidden group">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}