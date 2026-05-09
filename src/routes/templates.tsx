import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/templates')({
  component: Templates,
})

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern Professional',
    img: '/template-modern.png',
    description: 'Clean header with blue accent, skills section, and modern typography. Great for tech and creative roles.',
    tags: ['Popular', 'Tech', 'Creative'],
    features: ['Blue accent header', 'Skills badges', 'Clean typography'],
  },
  {
    id: 'minimal',
    name: 'Minimal Clean',
    img: '/template-minimal.png',
    description: 'Ultra-clean design with subtle dividers. Lets your content speak for itself.',
    tags: ['ATS-Friendly', 'Minimal'],
    features: ['Subtle dividers', 'Maximum readability', 'Compact layout'],
  },
  {
    id: 'corporate',
    name: 'Corporate ATS',
    img: '/template-corporate.png',
    description: 'Traditional corporate layout optimized for ATS parsing. Bold section headers, structured format.',
    tags: ['ATS-Optimized', 'Finance', 'Legal'],
    features: ['ATS optimized', 'Bold headers', 'Traditional structure'],
  },
  {
    id: 'twocol',
    name: 'Two-Column Layout',
    img: '/template-twocol.png',
    description: 'Skills and education on the left, experience on the right. Efficient use of space.',
    tags: ['Space-Efficient', 'Design', 'Marketing'],
    features: ['Sidebar layout', 'Skills panel', 'Space efficient'],
  },
  {
    id: 'creative',
    name: 'Creative Layout',
    img: '/template-creative.png',
    description: 'Bold and distinctive design for creative professionals. Stand out from the crowd.',
    tags: ['Creative', 'Design', 'Media'],
    features: ['Bold design', 'Creative formatting', 'Visual hierarchy'],
  },
  {
    id: 'compact',
    name: 'Compact Resume',
    img: '/template-compact.png',
    description: 'Fits more content in less space. Perfect for experienced candidates with extensive history.',
    tags: ['Senior', 'Experienced'],
    features: ['Dense layout', 'Senior-level', 'Maximum content'],
  },
]

export default function Templates() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-200 py-12 px-4 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-3">Resume Templates</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">Professional, ATS-friendly designs for every industry. Each template controls both the visual layout and the AI generation output.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEMPLATES.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 transition-all group">
              {/* Preview */}
              <div className="relative bg-gray-100 aspect-[3/4] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                  {t.tags.map(tag => (
                    <span key={tag} className="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-1">{t.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{t.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {t.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/builder"
                  search={{ template: t.id } as Record<string, string>}
                  className="block w-full text-center py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-sm"
                >
                  Use Template
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Info box */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">All templates are ATS-optimized</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">Every template is designed to pass Applicant Tracking Systems while looking great to human recruiters. The AI generates content that fits each template's layout perfectly.</p>
          <Link to="/builder" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors">
            Start Building Your Resume
          </Link>
        </div>
      </div>
    </div>
  )
}
