import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Sparkles, Download, FileText, Star, CheckCircle, Zap, Target, RefreshCw } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const TEMPLATES = [
  { name: 'Modern Professional', img: '/template-modern.png', tag: 'Popular' },
  { name: 'Minimal Clean', img: '/template-minimal.png', tag: 'ATS-Friendly' },
  { name: 'Corporate ATS', img: '/template-corporate.png', tag: 'Recruiter Pick' },
]

const FEATURES = [
  { icon: <Sparkles size={24} className="text-blue-500" />, title: 'AI-Powered Generation', desc: 'Claude AI analyzes job descriptions and crafts tailored resumes that beat ATS filters.' },
  { icon: <Target size={24} className="text-purple-500" />, title: 'ATS Optimization', desc: 'Keyword extraction, score analysis, and ATS-friendly formatting built right in.' },
  { icon: <Download size={24} className="text-green-500" />, title: 'PDF & DOCX Export', desc: 'Download your resume in any format, preserving the template layout perfectly.' },
  { icon: <FileText size={24} className="text-orange-500" />, title: 'Multiple Profiles', desc: 'Manage several personas for different industries — all saved and accessible instantly.' },
  { icon: <RefreshCw size={24} className="text-pink-500" />, title: 'Version History', desc: 'Every generated resume is saved automatically so you can revisit previous versions.' },
  { icon: <Zap size={24} className="text-yellow-500" />, title: 'Cover Letter AI', desc: 'Generate compelling, personalized cover letters alongside your resume in one click.' },
]

const STEPS = [
  { num: '01', title: 'Create your profile', desc: 'Add your work experience, education, and skills once. Reuse across all resumes.' },
  { num: '02', title: 'Paste a job description', desc: 'Drop in the job posting you\'re targeting and let AI extract the key requirements.' },
  { num: '03', title: 'Generate & optimize', desc: 'AI writes a tailored resume with ATS keywords and professional bullet points.' },
  { num: '04', title: 'Download & apply', desc: 'Export as PDF or DOCX and start applying — completely free, no limits.' },
]

const TESTIMONIALS = [
  { name: 'Sarah Johnson', role: 'Product Manager', stars: 5, text: 'This resume generator saved me hours. The AI tailored my resume perfectly to each job posting.' },
  { name: 'Michael Chen', role: 'Software Engineer', stars: 5, text: 'I tailored resumes for several jobs quickly. The ATS scoring helped me understand what was missing.' },
  { name: 'David Rodriguez', role: 'Marketing Specialist', stars: 5, text: 'Clean interface and incredibly easy to use. Got more interview callbacks after switching to this tool.' },
  { name: 'Emily Carter', role: 'UX Designer', stars: 5, text: 'The templates look so professional. Clients often ask me what tool I used to create my portfolio resume.' },
  { name: 'James Walker', role: 'Data Analyst', stars: 5, text: 'Best free resume builder I\'ve used. The cover letter generator is a great bonus feature.' },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-24 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <Sparkles size={14} /> AI-Powered Resume Builder — 100% Free
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-gray-900 leading-tight">
            Land your dream job with an{' '}
            <span className="text-blue-600">AI-crafted</span> resume
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Generate unlimited, ATS-optimized resumes tailored to any job description.
            Manage multiple profiles, choose from professional templates, and download instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/builder"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 text-lg"
            >
              Start Building Free <ArrowRight size={20} />
            </Link>
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-all text-lg"
            >
              Browse Templates
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-gray-500">
            {['No signup required', 'Unlimited resumes', 'Free forever'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-green-500" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need to get hired</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Professional tools that used to cost hundreds — now free, powered by AI.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                <div className="mb-4 w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-gray-500 text-lg">From profile to job application in under 5 minutes.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <div key={s.num} className="text-center relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-blue-200" />
                )}
                <div className="relative inline-flex w-16 h-16 rounded-full bg-blue-600 text-white items-center justify-center font-black text-lg mb-4 shadow-lg shadow-blue-500/30">
                  {s.num}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates preview */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Professional templates</h2>
            <p className="text-gray-500 text-lg">ATS-friendly designs that impress recruiters and hiring managers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {TEMPLATES.map((t) => (
              <div key={t.name} className="group rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 transition-all">
                <div className="relative bg-gray-100 aspect-[3/4] overflow-hidden">
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">{t.tag}</span>
                </div>
                <div className="p-4 flex items-center justify-between bg-white">
                  <span className="font-semibold text-gray-800">{t.name}</span>
                  <Link to="/templates" className="text-blue-600 text-sm font-medium hover:underline">Preview →</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/templates" className="inline-flex items-center gap-2 px-6 py-3 border border-blue-200 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all">
              View all templates <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Loved by job seekers</h2>
            <p className="text-gray-500 text-lg">Thousands of people have landed interviews using our platform.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <Stars count={t.stars} />
                <p className="text-gray-700 mt-3 mb-4 text-sm leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/reviews" className="text-blue-600 font-medium hover:underline">Read all reviews →</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to land your next job?</h2>
          <p className="text-blue-100 text-lg mb-8">Create your first AI-powered resume in minutes. No account needed. Always free.</p>
          <Link
            to="/builder"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all text-lg shadow-lg"
          >
            Get Started Free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2 text-white font-bold text-xl">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="7" fill="#2563EB"/>
                <rect x="6" y="7" width="10" height="1.5" rx="0.75" fill="white"/>
                <rect x="6" y="11" width="16" height="1.5" rx="0.75" fill="white"/>
                <rect x="6" y="15" width="13" height="1.5" rx="0.75" fill="white"/>
                <rect x="6" y="19" width="8" height="1.5" rx="0.75" fill="white"/>
              </svg>
              AI Resume
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">Enquiries:</span>
              <a
                href="mailto:isreallevis2@gmail.com"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                title="Email us"
                aria-label="Send email"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
              <a
                href="https://t.me/Isreal_Levis"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition-colors"
                title="Telegram"
                aria-label="Contact on Telegram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-300">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            © 2026 AI Resume Generator. All rights reserved. Free for everyone, forever.
          </div>
        </div>
      </footer>
    </div>
  )
}
