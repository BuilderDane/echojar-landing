import Link from "next/link"
import { type Locale } from '@/lib/i18n'
import Footer from '@/components/footer'

interface TermsPageProps {
  params: { locale: Locale }
}

export default function TermsPage({ params }: TermsPageProps) {
  const { locale } = params
  
  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16 max-w-4xl">
          
          <div className="mb-8">
            <Link 
              href={`/${locale}`}
              className="text-pink-500 hover:text-pink-600 transition-colors duration-200 mb-4 inline-block"
            >
              ← {locale === 'en' ? 'Back to Home' : '返回首页'}
            </Link>
          </div>

          <div className="prose prose-lg max-w-none">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              {locale === 'en' ? 'Terms of Service' : '用户协议'}
            </h1>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-8">
              <p className="text-blue-800 font-medium">
                {locale === 'en' 
                  ? 'Last updated: August 2025' 
                  : '最后更新：2025年8月'
                }
              </p>
            </div>

            {locale === 'en' ? (
              <>
                <h2>Agreement to Terms</h2>
                <p>By downloading, installing, or using EchoJar Diary, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our service.</p>

                <h2>Description of Service</h2>
                <p>EchoJar Diary is a voice-first journaling application that provides:</p>
                <ul>
                  <li>AI-powered voice-to-text transcription</li>
                  <li>Automatic identification of positive moments (Jar of Happiness)</li>
                  <li>Secure, private diary storage</li>
                  <li>Accessibility features for users with diverse needs</li>
                </ul>

                <h2>User Accounts and Responsibilities</h2>
                <p>When using EchoJar Diary, you agree to:</p>
                <ul>
                  <li>Provide accurate information when creating an account</li>
                  <li>Keep your account credentials secure</li>
                  <li>Use the service for personal, non-commercial purposes</li>
                  <li>Not share inappropriate, harmful, or illegal content</li>
                  <li>Respect the intellectual property rights of others</li>
                </ul>

                <h2>Privacy and Data Protection</h2>
                <p>Your privacy is important to us. Our data practices are governed by our Privacy Policy, which is incorporated into these terms by reference.</p>

                <h2>Acceptable Use</h2>
                <p>You may not use EchoJar Diary to:</p>
                <ul>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Harass, abuse, or harm others</li>
                  <li>Upload malicious code or attempt to hack the service</li>
                  <li>Impersonate others or create false accounts</li>
                  <li>Use the service for commercial purposes without permission</li>
                </ul>

                <h2>Intellectual Property</h2>
                <p>The EchoJar Diary app, including its design, features, and content, is protected by intellectual property laws. You retain ownership of your diary entries and personal content.</p>

                <h2>Service Availability</h2>
                <p>While we strive to provide reliable service, we cannot guarantee 100% uptime. The service may be temporarily unavailable due to maintenance, updates, or technical issues.</p>

                <h2>Limitation of Liability</h2>
                <p>EchoJar Diary is provided &quot;as is&quot; without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the service.</p>

                <h2>Termination</h2>
                <p>You may terminate your account at any time by deleting the app and your account. We reserve the right to suspend or terminate accounts that violate these terms.</p>

                <h2>Changes to Terms</h2>
                <p>We may update these terms occasionally. Continued use of the service after changes constitutes acceptance of the new terms.</p>

                <h2>Governing Law</h2>
                <p>These terms are governed by applicable laws. Any disputes will be resolved through appropriate legal channels.</p>

                <h2>Contact Information</h2>
                <p>For questions about these terms, contact us at:</p>
                <p>Email: <a href="mailto:support@echojardiary.com" className="text-pink-500 hover:text-pink-600">support@echojardiary.com</a></p>
              </>
            ) : (
              <>
                <h2>同意条款</h2>
                <p>通过下载、安装或使用EchoJar Diary，您同意受本用户协议约束。如果您不同意这些条款，请勿使用我们的服务。</p>

                <h2>服务描述</h2>
                <p>EchoJar Diary是一款语音优先的日记应用，提供以下功能：</p>
                <ul>
                  <li>AI驱动的语音转文字转录</li>
                  <li>自动识别积极时刻（幸福罐功能）</li>
                  <li>安全、私密的日记存储</li>
                  <li>面向不同需求用户的无障碍功能</li>
                </ul>

                <h2>用户账户与责任</h2>
                <p>使用EchoJar Diary时，您同意：</p>
                <ul>
                  <li>创建账户时提供准确信息</li>
                  <li>保护您的账户凭据安全</li>
                  <li>将服务用于个人、非商业用途</li>
                  <li>不分享不当、有害或非法内容</li>
                  <li>尊重他人的知识产权</li>
                </ul>

                <h2>隐私与数据保护</h2>
                <p>您的隐私对我们很重要。我们的数据处理实践受隐私政策约束，该政策通过引用纳入本条款。</p>

                <h2>可接受的使用</h2>
                <p>您不得使用EchoJar Diary：</p>
                <ul>
                  <li>违反任何适用的法律法规</li>
                  <li>骚扰、虐待或伤害他人</li>
                  <li>上传恶意代码或试图攻击服务</li>
                  <li>冒充他人或创建虚假账户</li>
                  <li>未经许可将服务用于商业用途</li>
                </ul>

                <h2>知识产权</h2>
                <p>EchoJar Diary应用程序，包括其设计、功能和内容，受知识产权法保护。您保留对日记内容和个人内容的所有权。</p>

                <h2>服务可用性</h2>
                <p>虽然我们努力提供可靠的服务，但无法保证100%的正常运行时间。由于维护、更新或技术问题，服务可能暂时不可用。</p>

                <h2>责任限制</h2>
                <p>EchoJar Diary按&quot;现状&quot;提供，不提供任何形式的保证。我们不对因使用服务而产生的任何间接、偶然或后果性损害承担责任。</p>

                <h2>终止</h2>
                <p>您可以随时通过删除应用和账户来终止您的账户。我们保留暂停或终止违反这些条款的账户的权利。</p>

                <h2>条款变更</h2>
                <p>我们可能会不时更新这些条款。条款变更后继续使用服务即表示接受新条款。</p>

                <h2>适用法律</h2>
                <p>这些条款受适用法律管辖。任何争议将通过适当的法律渠道解决。</p>

                <h2>联系信息</h2>
                <p>如对这些条款有疑问，请联系我们：</p>
                <p>邮箱：<a href="mailto:support@echojardiary.com" className="text-pink-500 hover:text-pink-600">support@echojardiary.com</a></p>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}