'use client'

import Link from "next/link"
import { useState } from "react"
import { type Locale } from '@/lib/i18n'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Footer from '@/components/footer'
import { Mail, MessageCircle, Phone } from "lucide-react"

interface SupportPageProps {
  params: { locale: Locale }
}

export default function SupportPage({ params }: SupportPageProps) {
  const { locale } = params
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }
  
  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 py-16 max-w-6xl">
          
          <div className="mb-8">
            <Link 
              href={`/${locale}`}
              className="text-pink-500 hover:text-pink-600 transition-colors duration-200 mb-4 inline-block"
            >
              ← {locale === 'en' ? 'Back to Home' : '返回首页'}
            </Link>
          </div>

          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {locale === 'en' ? 'Support & Help' : '支持与帮助'}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {locale === 'en' 
                ? "We're here to help you get the most out of EchoJar Diary. Reach out with any questions, feedback, or concerns."
                : '我们在此帮助您充分利用EchoJar Diary。如有任何疑问、反馈或关注，请随时联系我们。'
              }
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            <div className="space-y-8">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900 flex items-center space-x-3">
                    <MessageCircle className="w-6 h-6 text-pink-500" />
                    <span>{locale === 'en' ? 'Send us a message' : '给我们留言'}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">✅</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {locale === 'en' ? 'Message sent!' : '消息已发送！'}
                      </h3>
                      <p className="text-gray-600">
                        {locale === 'en' 
                          ? "We'll get back to you as soon as possible."
                          : '我们会尽快回复您。'
                        }
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">
                            {locale === 'en' ? 'Name' : '姓名'}
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">
                            {locale === 'en' ? 'Email' : '邮箱'}
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="rounded-lg"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="subject">
                          {locale === 'en' ? 'Subject' : '主题'}
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="rounded-lg"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="message">
                          {locale === 'en' ? 'Message' : '消息内容'}
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="rounded-lg"
                          placeholder={locale === 'en' 
                            ? "Tell us how we can help you..."
                            : '告诉我们如何为您提供帮助...'
                          }
                        />
                      </div>
                      
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-lg py-6 text-lg"
                      >
                        {isSubmitting 
                          ? (locale === 'en' ? 'Sending...' : '发送中...')
                          : (locale === 'en' ? 'Send Message' : '发送消息')
                        }
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <Mail className="w-8 h-8 text-pink-500" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {locale === 'en' ? 'Email Support' : '邮件支持'}
                      </h3>
                      <p className="text-gray-600">
                        {locale === 'en' ? 'Get help via email' : '通过邮件获得帮助'}
                      </p>
                    </div>
                  </div>
                  <a 
                    href="mailto:support@echojardiary.com"
                    className="text-pink-500 hover:text-pink-600 font-medium text-lg"
                  >
                    support@echojardiary.com
                  </a>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    {locale === 'en' ? 'Common Questions' : '常见问题'}
                  </h3>
                  <div className="space-y-4">
                    {(locale === 'en' ? [
                      {
                        q: "How secure is my diary data?",
                        a: "All diary entries are encrypted and stored locally on your device. We never store your personal diary content on our servers."
                      },
                      {
                        q: "Can I export my diary entries?",
                        a: "Yes, you can export all your diary entries at any time from the app settings."
                      },
                      {
                        q: "Is EchoJar Diary accessible?",
                        a: "Absolutely! We've designed the app with full VoiceOver support, high contrast mode, and large buttons for accessibility."
                      }
                    ] : [
                      {
                        q: "我的日记数据有多安全？",
                        a: "所有日记内容都经过加密并存储在您的设备本地。我们绝不会在服务器上存储您的个人日记内容。"
                      },
                      {
                        q: "我能导出我的日记吗？",
                        a: "是的，您可以随时从应用设置中导出您的所有日记内容。"
                      },
                      {
                        q: "EchoJar Diary支持无障碍功能吗？",
                        a: "当然！我们设计了完整的VoiceOver支持、高对比度模式和大按钮，确保无障碍访问。"
                      }
                    ]).map((item, index) => (
                      <div key={index} className="border-l-4 border-pink-200 pl-4">
                        <h4 className="font-medium text-gray-900 mb-1">{item.q}</h4>
                        <p className="text-gray-600 text-sm">{item.a}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-pink-500 to-purple-600 text-white">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">
                    {locale === 'en' ? 'Need urgent help?' : '需要紧急帮助？'}
                  </h3>
                  <p className="text-pink-100 mb-6">
                    {locale === 'en' 
                      ? "We typically respond to support emails within 24 hours."
                      : '我们通常会在24小时内回复支持邮件。'
                    }
                  </p>
                  <Button 
                    className="bg-white text-purple-600 hover:bg-gray-100 rounded-lg"
                    asChild
                  >
                    <a href="mailto:support@echojardiary.com">
                      {locale === 'en' ? 'Email us directly' : '直接发送邮件'}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}