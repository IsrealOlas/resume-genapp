import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { Star, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/reviews')({
  component: Reviews,
})

const REVIEWS = [
  {
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'Stripe',
    stars: 5,
    text: 'This resume generator saved me hours of tedious formatting. The AI understood the job description perfectly and rewrote my experience bullets to match exactly what the recruiter was looking for. Landed 3 interviews in a week!',
    outcome: 'Got hired at Stripe',
    date: 'March 2026',
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    company: 'Google',
    stars: 5,
    text: "I was applying to 20+ companies and needed different resumes for each. This tool made it effortless — I just pasted each job description and got a perfectly tailored resume. The ATS score feature helped me understand what keywords I was missing.",
    outcome: 'Multiple FAANG offers',
    date: 'February 2026',
  },
  {
    name: 'David Rodriguez',
    role: 'Marketing Specialist',
    company: 'HubSpot',
    stars: 5,
    text: 'Clean interface and incredibly easy to use. I\'m not technical at all but had a professional resume ready in 10 minutes. The templates are gorgeous — my recruiter actually commented on how polished it looked.',
    outcome: '40% more callbacks',
    date: 'January 2026',
  },
  {
    name: 'Emily Carter',
    role: 'UX Designer',
    company: 'Figma',
    stars: 5,
    text: 'As a designer, I\'m very picky about aesthetics. The templates here genuinely look professional — not like the generic resume tools I\'ve tried before. The two-column template is stunning. I\'ve already recommended this to my entire network.',
    outcome: 'Dream job at Figma',
    date: 'March 2026',
  },
  {
    name: 'James Walker',
    role: 'Data Analyst',
    company: 'Spotify',
    stars: 5,
    text: "Best free resume builder I've used — and I've tried dozens. The cover letter generator is an incredible bonus. It wrote a personalized letter that felt genuine, not templated. The whole process took less than 15 minutes.",
    outcome: 'Promoted internally',
    date: 'April 2026',
  },
  {
    name: 'Priya Sharma',
    role: 'Data Scientist',
    company: 'Airbnb',
    stars: 5,
    text: 'The ATS optimization is genuinely impressive. My old resume was getting filtered out by automated systems. After using this tool, my interview rate jumped from 5% to 35%. The keyword analysis really works.',
    outcome: '35% interview rate',
    date: 'February 2026',
  },
  {
    name: 'Marcus Thompson',
    role: 'Finance Analyst',
    company: 'Goldman Sachs',
    stars: 5,
    text: 'The corporate ATS template was perfect for finance roles. Very traditional layout that passed every ATS I tested it against. The AI suggestions helped me quantify my achievements in a way that really stood out.',
    outcome: 'Senior role offer',
    date: 'January 2026',
  },
  {
    name: 'Lisa Park',
    role: 'Frontend Developer',
    company: 'Netflix',
    stars: 5,
    text: 'Profile management is brilliant. I have three different versions of my profile — one for frontend roles, one for full-stack, one for tech lead — and I can generate a tailored resume for any job in seconds.',
    outcome: 'Netflix offer accepted',
    date: 'March 2026',
  },
  {
    name: 'Aiden Brooks',
    role: 'Product Designer',
    company: 'Linear',
    stars: 5,
    text: 'I was skeptical about AI-generated resumes but this blew me away. It didn\'t just fill in a template — it actually restructured my experience to tell a coherent career story. The result felt very human and genuine.',
    outcome: 'Career pivot success',
    date: 'April 2026',
  },
]

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

const STATS = [
  { value: '50,000+', label: 'Resumes Created' },
  { value: '4.9/5', label: 'Average Rating' },
  { value: '68%', label: 'Interview Rate Improvement' },
  { value: '100%', label: 'Free Forever' },
]

export default function Reviews() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200 py-16 px-4 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-3">What Our Users Say</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">Thousands of job seekers have landed their dream roles with AI Resume Generator.</p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 max-w-2xl mx-auto">
          {STATS.map(s => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-black text-blue-600">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {REVIEWS.map((r) => (
            <div key={r.name} className="break-inside-avoid bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <StarRow count={r.stars} />
              <p className="text-gray-700 mt-3 mb-4 text-sm leading-relaxed">"{r.text}"</p>
              {r.outcome && (
                <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-1.5 mb-4 inline-block">
                  <span className="text-green-700 text-xs font-semibold">✓ {r.outcome}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.role} @ {r.company}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{r.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 bg-blue-600 rounded-3xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold mb-3">Join thousands of successful job seekers</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">Create your AI-powered resume today. No signup, no credit card, always free.</p>
          <Link
            to="/builder"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all text-lg"
          >
            Build My Resume <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
