import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'AI Resume Generator — Free, Fast & Professional' },
      { name: 'description', content: 'Create, optimize, and download professional resumes with AI. ATS-friendly templates, instant generation, and free forever.' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased">
        <SiteHeader />
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="28" height="28" rx="7" fill="#2563EB"/>
            <rect x="6" y="7" width="10" height="1.5" rx="0.75" fill="white"/>
            <rect x="6" y="11" width="16" height="1.5" rx="0.75" fill="white"/>
            <rect x="6" y="15" width="13" height="1.5" rx="0.75" fill="white"/>
            <rect x="6" y="19" width="8" height="1.5" rx="0.75" fill="white"/>
          </svg>
          AI Resume
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition-colors [&.active]:text-blue-600">Home</Link>
          <Link to="/builder" className="hover:text-blue-600 transition-colors [&.active]:text-blue-600">Builder</Link>
          <Link to="/templates" className="hover:text-blue-600 transition-colors [&.active]:text-blue-600">Templates</Link>
          <Link to="/reviews" className="hover:text-blue-600 transition-colors [&.active]:text-blue-600">Reviews</Link>
        </nav>
        <Link to="/builder" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
          Build Resume
        </Link>
      </div>
    </header>
  )
}
