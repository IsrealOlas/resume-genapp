'use client'
import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useCallback, useRef } from 'react'
import {
  Plus, Save, Trash2, RefreshCw, ChevronDown, Sparkles, Download,
  FileText, Target, X, Edit3, Check, AlertCircle, Loader2, Star, Copy
} from 'lucide-react'

export const Route = createFileRoute('/builder')({
  component: Builder,
})

// ---- Types ----
type WorkExp = { company: string; role: string; period: string; location: string; bullets: string[] }
type Education = { degree: string; institution: string; period: string }

interface Profile {
  id?: number
  name: string
  location: string
  phone: string
  email: string
  portfolio: string
  yearsOfExperience: number
  workExperience: WorkExp[]
  education: Education[]
  skills: string[]
  summary: string
}

interface GeneratedResume {
  summary: string
  skills: string[]
  workExperience: WorkExp[]
  education: Education[]
  keywords: string[]
  atsScore: number
  suggestions: string[]
  coverLetter?: string
}

const BLANK_PROFILE: Profile = {
  name: '', location: '', phone: '', email: '', portfolio: '',
  yearsOfExperience: 0, workExperience: [], education: [], skills: [], summary: '',
}

const EXAMPLE_PROFILE: Profile = {
  name: 'Isreal Olatunji',
  location: 'Osogbo, Osun State, Nigeria',
  phone: '+234 8168678573',
  email: 'isreallevis2@gmail.com',
  portfolio: 'https://isreallevis.lovable.app',
  yearsOfExperience: 5,
  workExperience: [
    { company: 'TechNova Solutions', role: 'Senior AI Engineer', period: '2029 – Present', location: 'Lagos, Nigeria', bullets: ['Led AI model deployment pipelines', 'Built ML infrastructure'] },
    { company: 'DataForge Labs', role: 'Machine Learning Engineer', period: '2028 – 2029', location: 'Remote US', bullets: ['Developed NLP models', 'Improved data pipeline efficiency by 40%'] },
    { company: 'SecureNet Africa', role: 'Cybersecurity Engineer', period: '2027 – 2028', location: 'Abuja, Nigeria', bullets: ['Managed security audits', 'Implemented zero-trust architecture'] },
    { company: 'ByteCraft Technologies', role: 'Junior Software Engineer', period: '2026 – 2027', location: 'Osogbo, Nigeria', bullets: ['Built REST APIs', 'Developed frontend dashboards'] },
  ],
  education: [
    { degree: 'Master of Science in Artificial Intelligence & Robotics', institution: 'Loyola University Chicago', period: '10/2027 – 09/2029' },
    { degree: 'Bachelor of Science in Cybersecurity', institution: 'Osun State University', period: '10/2023 – 09/2027' },
  ],
  skills: ['Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'Cybersecurity', 'React', 'Node.js', 'AWS'],
  summary: 'Senior AI Engineer with 5 years of experience building intelligent systems and secure infrastructure.',
}

const TEMPLATES = [
  { id: 'modern', name: 'Modern Professional' },
  { id: 'minimal', name: 'Minimal Clean' },
  { id: 'corporate', name: 'Corporate ATS' },
  { id: 'twocol', name: 'Two Column' },
  { id: 'creative', name: 'Creative Layout' },
  { id: 'compact', name: 'Compact Resume' },
]

function getSessionId(): string {
  if (typeof window === 'undefined') return 'ssr'
  let id = localStorage.getItem('resume_session_id')
  if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('resume_session_id', id) }
  return id
}

async function apiFetch(path: string, opts?: RequestInit) {
  const sid = getSessionId()
  return fetch(path, { ...opts, headers: { 'Content-Type': 'application/json', 'x-session-id': sid, ...opts?.headers } })
}

// ---- ATS Score Bar ----
function AtsBar({ score }: { score: number }) {
  const color = score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-400'
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">ATS Score</span>
        <span className={`font-bold ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-500'}`}>{score}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

// ---- Resume Preview ----
function ResumePreview({ profile, generated, template }: { profile: Profile; generated: GeneratedResume | null; template: string }) {
  const data = generated || {
    summary: profile.summary,
    skills: profile.skills,
    workExperience: profile.workExperience,
    education: profile.education,
    keywords: [],
    atsScore: 0,
    suggestions: [],
  }

  const isTwoCol = template === 'twocol'
  const isCompact = template === 'compact'
  const isMinimal = template === 'minimal'
  const isCorporate = template === 'corporate'

  return (
    <div id="resume-preview" className={`bg-white shadow-lg text-gray-900 text-xs ${isCompact ? 'p-5' : 'p-8'} font-sans`} style={{ minHeight: '700px' }}>
      {/* Header */}
      <div className={`mb-4 ${isCorporate ? 'border-b-4 border-blue-700 pb-4' : isMinimal ? 'border-b border-gray-200 pb-4' : 'bg-blue-600 text-white rounded-xl p-5 mb-5'}`}>
        <div className={isCorporate || isMinimal ? '' : 'text-white'}>
          <h1 className={`font-black ${isCompact ? 'text-lg' : 'text-2xl'} mb-1`}>{profile.name || 'Your Name'}</h1>
          <div className={`flex flex-wrap gap-x-4 gap-y-1 text-xs ${isCorporate || isMinimal ? 'text-gray-600' : 'text-blue-100'}`}>
            {profile.location && <span>{profile.location}</span>}
            {profile.phone && <span>{profile.phone}</span>}
            {profile.email && <span>{profile.email}</span>}
            {profile.portfolio && <span>{profile.portfolio}</span>}
          </div>
        </div>
      </div>

      {isTwoCol ? (
        <div className="flex gap-5">
          {/* Left col */}
          <div className="w-1/3 space-y-4">
            {data.skills.length > 0 && (
              <div>
                <h2 className="font-bold text-blue-700 uppercase text-xs tracking-widest mb-2 border-b border-blue-200 pb-1">Skills</h2>
                <div className="flex flex-wrap gap-1">
                  {data.skills.map((s) => <span key={s} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">{s}</span>)}
                </div>
              </div>
            )}
            {data.education.length > 0 && (
              <div>
                <h2 className="font-bold text-blue-700 uppercase text-xs tracking-widest mb-2 border-b border-blue-200 pb-1">Education</h2>
                {data.education.map((e, i) => (
                  <div key={i} className="mb-2">
                    <p className="font-semibold text-xs">{e.degree}</p>
                    <p className="text-gray-500 text-xs">{e.institution}</p>
                    <p className="text-gray-400 text-xs">{e.period}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Right col */}
          <div className="flex-1 space-y-4">
            {data.summary && (
              <div>
                <h2 className="font-bold text-blue-700 uppercase text-xs tracking-widest mb-2 border-b border-blue-200 pb-1">Summary</h2>
                <p className="text-gray-700 leading-relaxed">{data.summary}</p>
              </div>
            )}
            {data.workExperience.length > 0 && (
              <div>
                <h2 className="font-bold text-blue-700 uppercase text-xs tracking-widest mb-2 border-b border-blue-200 pb-1">Experience</h2>
                {data.workExperience.map((w, i) => (
                  <div key={i} className="mb-3">
                    <div className="flex justify-between">
                      <span className="font-semibold">{w.role}</span>
                      <span className="text-gray-400">{w.period}</span>
                    </div>
                    <p className="text-blue-600 font-medium">{w.company} {w.location && `· ${w.location}`}</p>
                    <ul className="mt-1 space-y-0.5 text-gray-600 list-disc list-inside">
                      {(w.bullets || []).map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {data.summary && (
            <div>
              <h2 className={`font-bold uppercase text-xs tracking-widest mb-2 pb-1 ${isCorporate ? 'text-blue-800 border-b-2 border-blue-800' : 'text-blue-600 border-b border-blue-200'}`}>Professional Summary</h2>
              <p className="text-gray-700 leading-relaxed">{data.summary}</p>
            </div>
          )}
          {data.workExperience.length > 0 && (
            <div>
              <h2 className={`font-bold uppercase text-xs tracking-widest mb-2 pb-1 ${isCorporate ? 'text-blue-800 border-b-2 border-blue-800' : 'text-blue-600 border-b border-blue-200'}`}>Work Experience</h2>
              {data.workExperience.map((w, i) => (
                <div key={i} className="mb-3">
                  <div className="flex flex-wrap justify-between">
                    <span className="font-semibold">{w.role} — {w.company}</span>
                    <span className="text-gray-400">{w.period}</span>
                  </div>
                  {w.location && <p className="text-gray-500 text-xs">{w.location}</p>}
                  <ul className="mt-1 space-y-0.5 text-gray-600 list-disc list-inside">
                    {(w.bullets || []).map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {data.education.length > 0 && (
            <div>
              <h2 className={`font-bold uppercase text-xs tracking-widest mb-2 pb-1 ${isCorporate ? 'text-blue-800 border-b-2 border-blue-800' : 'text-blue-600 border-b border-blue-200'}`}>Education</h2>
              {data.education.map((e, i) => (
                <div key={i} className="mb-2 flex flex-wrap justify-between">
                  <div>
                    <p className="font-semibold">{e.degree}</p>
                    <p className="text-gray-500">{e.institution}</p>
                  </div>
                  <span className="text-gray-400">{e.period}</span>
                </div>
              ))}
            </div>
          )}
          {data.skills.length > 0 && (
            <div>
              <h2 className={`font-bold uppercase text-xs tracking-widest mb-2 pb-1 ${isCorporate ? 'text-blue-800 border-b-2 border-blue-800' : 'text-blue-600 border-b border-blue-200'}`}>Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {data.skills.map((s) => <span key={s} className={`px-2 py-0.5 rounded text-xs font-medium ${isCorporate ? 'bg-blue-800 text-white' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>{s}</span>)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ---- Profile Edit Modal ----
function ProfileEditModal({ profile, onSave, onClose }: { profile: Profile; onSave: (p: Profile) => void; onClose: () => void }) {
  const [form, setForm] = useState<Profile>({ ...profile })
  const set = (field: keyof Profile, val: unknown) => setForm(p => ({ ...p, [field]: val }))

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center overflow-y-auto py-8 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Edit Profile</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            {(['name', 'email', 'phone', 'location', 'portfolio'] as const).map((f) => (
              <div key={f} className={f === 'name' || f === 'portfolio' ? 'col-span-2' : ''}>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">{f}</label>
                <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" value={form[f] as string} onChange={e => set(f, e.target.value)} />
              </div>
            ))}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Years of Experience</label>
              <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" value={form.yearsOfExperience} onChange={e => set('yearsOfExperience', parseInt(e.target.value) || 0)} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Summary</label>
            <textarea className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none" rows={3} value={form.summary} onChange={e => set('summary', e.target.value)} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Skills (comma-separated)</label>
            </div>
            <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" value={form.skills.join(', ')} onChange={e => set('skills', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} placeholder="Python, React, AWS..." />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Work Experience</label>
              <button onClick={() => set('workExperience', [...form.workExperience, { company: '', role: '', period: '', location: '', bullets: [''] }])} className="text-xs text-blue-600 hover:underline flex items-center gap-1"><Plus size={12} /> Add</button>
            </div>
            {form.workExperience.map((w, i) => (
              <div key={i} className="border border-gray-200 rounded-xl p-4 mb-3 relative">
                <button onClick={() => set('workExperience', form.workExperience.filter((_, j) => j !== i))} className="absolute top-3 right-3 text-red-400 hover:text-red-600"><X size={14} /></button>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  {(['company', 'role', 'period', 'location'] as const).map(f => (
                    <div key={f}>
                      <label className="text-xs text-gray-400 capitalize">{f}</label>
                      <input className="w-full border border-gray-200 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-blue-400" value={w[f]} onChange={e => { const we = [...form.workExperience]; we[i] = { ...we[i], [f]: e.target.value }; set('workExperience', we) }} />
                    </div>
                  ))}
                </div>
                <label className="text-xs text-gray-400">Bullet points (one per line)</label>
                <textarea className="w-full border border-gray-200 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-blue-400 resize-none" rows={3} value={w.bullets.join('\n')} onChange={e => { const we = [...form.workExperience]; we[i] = { ...we[i], bullets: e.target.value.split('\n') }; set('workExperience', we) }} />
              </div>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Education</label>
              <button onClick={() => set('education', [...form.education, { degree: '', institution: '', period: '' }])} className="text-xs text-blue-600 hover:underline flex items-center gap-1"><Plus size={12} /> Add</button>
            </div>
            {form.education.map((e, i) => (
              <div key={i} className="border border-gray-200 rounded-xl p-4 mb-3 relative">
                <button onClick={() => set('education', form.education.filter((_, j) => j !== i))} className="absolute top-3 right-3 text-red-400 hover:text-red-600"><X size={14} /></button>
                {(['degree', 'institution', 'period'] as const).map(f => (
                  <div key={f} className="mb-2">
                    <label className="text-xs text-gray-400 capitalize">{f}</label>
                    <input className="w-full border border-gray-200 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-blue-400" value={e[f]} onChange={ev => { const ed = [...form.education]; ed[i] = { ...ed[i], [f]: ev.target.value }; set('education', ed) }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
          <button onClick={() => onSave(form)} className="px-5 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Profile</button>
        </div>
      </div>
    </div>
  )
}

// ---- Main Builder ----
export default function Builder() {
  const [profiles, setProfilesList] = useState<Profile[]>([])
  const [selectedProfileId, setSelectedProfileId] = useState<number | null>(null)
  const [currentProfile, setCurrentProfile] = useState<Profile>({ ...BLANK_PROFILE })
  const [editModal, setEditModal] = useState(false)
  const [jobDescription, setJobDescription] = useState('')
  const [template, setTemplate] = useState('modern')
  const [generated, setGenerated] = useState<GeneratedResume | null>(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [loading, setLoading] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'preview' | 'cover'>('preview')
  const previewRef = useRef<HTMLDivElement>(null)

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const loadProfiles = useCallback(async () => {
    try {
      const res = await apiFetch('/api/profiles')
      const data = await res.json()
      setProfilesList(data)
    } catch { /* ignore on first load */ }
  }, [])

  useEffect(() => { loadProfiles() }, [loadProfiles])

  const selectProfile = (id: number) => {
    const p = profiles.find(pr => pr.id === id)
    if (p) { setCurrentProfile(p); setSelectedProfileId(id); setGenerated(null) }
  }

  const saveProfile = async () => {
    setLoading('save')
    try {
      if (selectedProfileId) {
        await apiFetch(`/api/profiles/${selectedProfileId}`, { method: 'PUT', body: JSON.stringify(currentProfile) })
        showToast('Profile saved!')
        await loadProfiles()
      } else {
        const res = await apiFetch('/api/profiles', { method: 'POST', body: JSON.stringify(currentProfile) })
        const created = await res.json()
        setSelectedProfileId(created.id)
        showToast('Profile created!')
        await loadProfiles()
      }
    } finally { setLoading(null) }
  }

  const deleteProfile = async () => {
    if (!selectedProfileId || !confirm('Delete this profile?')) return
    setLoading('delete')
    try {
      await apiFetch(`/api/profiles/${selectedProfileId}`, { method: 'DELETE' })
      setSelectedProfileId(null)
      setCurrentProfile({ ...BLANK_PROFILE })
      setGenerated(null)
      showToast('Profile deleted')
      await loadProfiles()
    } finally { setLoading(null) }
  }

  const callAI = async (action: string) => {
    if (!currentProfile.name) { showToast('Please fill in your profile first'); return }
    setLoading(action)
    try {
      const res = await apiFetch('/api/ai-generate', {
        method: 'POST',
        body: JSON.stringify({ profile: currentProfile, jobDescription, action }),
      })
      const data = await res.json()
      if (action === 'cover-letter') {
        setCoverLetter(data.coverLetter || '')
        setActiveTab('cover')
        showToast('Cover letter generated!')
      } else {
        setGenerated(data)
        setActiveTab('preview')
        showToast(action === 'generate' ? 'Resume generated!' : 'Resume optimized!')
      }
    } catch {
      showToast('AI generation failed. Please try again.')
    } finally { setLoading(null) }
  }

  const downloadPdf = async () => {
    const el = document.getElementById('resume-preview')
    if (!el) return
    setLoading('pdf')
    try {
      const { default: html2canvas } = await import('html2canvas')
      const { default: jsPDF } = await import('jspdf')
      const canvas = await html2canvas(el, { scale: 2, useCORS: true })
      const pdf = new jsPDF('p', 'mm', 'a4')
      const imgData = canvas.toDataURL('image/png')
      const width = pdf.internal.pageSize.getWidth()
      const height = (canvas.height / canvas.width) * width
      pdf.addImage(imgData, 'PNG', 0, 0, width, height)
      pdf.save(`${currentProfile.name || 'resume'}.pdf`)
      showToast('PDF downloaded!')
    } finally { setLoading(null) }
  }

  const downloadDocx = async () => {
    setLoading('docx')
    try {
      const { Document, Packer, Paragraph, TextRun, HeadingLevel } = await import('docx')
      const data = generated || { summary: currentProfile.summary, skills: currentProfile.skills, workExperience: currentProfile.workExperience, education: currentProfile.education }
      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({ text: currentProfile.name, heading: HeadingLevel.HEADING_1 }),
            new Paragraph({ children: [new TextRun({ text: [currentProfile.location, currentProfile.phone, currentProfile.email].filter(Boolean).join(' | '), size: 20 })] }),
            new Paragraph({ text: '' }),
            ...(data.summary ? [new Paragraph({ text: 'PROFESSIONAL SUMMARY', heading: HeadingLevel.HEADING_2 }), new Paragraph({ text: data.summary }), new Paragraph({ text: '' })] : []),
            ...(data.workExperience?.length ? [
              new Paragraph({ text: 'WORK EXPERIENCE', heading: HeadingLevel.HEADING_2 }),
              ...data.workExperience.flatMap(w => [
                new Paragraph({ children: [new TextRun({ text: `${w.role} — ${w.company}`, bold: true })] }),
                new Paragraph({ children: [new TextRun({ text: `${w.period} | ${w.location}`, italics: true, size: 18 })] }),
                ...(w.bullets || []).map(b => new Paragraph({ text: `• ${b}` })),
                new Paragraph({ text: '' }),
              ]),
            ] : []),
            ...(data.education?.length ? [
              new Paragraph({ text: 'EDUCATION', heading: HeadingLevel.HEADING_2 }),
              ...data.education.flatMap(e => [
                new Paragraph({ children: [new TextRun({ text: e.degree, bold: true })] }),
                new Paragraph({ text: `${e.institution} | ${e.period}` }),
                new Paragraph({ text: '' }),
              ]),
            ] : []),
            ...(data.skills?.length ? [
              new Paragraph({ text: 'SKILLS', heading: HeadingLevel.HEADING_2 }),
              new Paragraph({ text: data.skills.join(', ') }),
            ] : []),
          ],
        }],
      })
      const blob = await Packer.toBlob(doc)
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `${currentProfile.name || 'resume'}.docx`
      link.click()
      showToast('DOCX downloaded!')
    } finally { setLoading(null) }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-fade-in">
          {toast}
        </div>
      )}

      {/* Edit Modal */}
      {editModal && (
        <ProfileEditModal
          profile={currentProfile}
          onSave={async (p) => { setCurrentProfile(p); setEditModal(false); await saveProfile() }}
          onClose={() => setEditModal(false)}
        />
      )}

      {/* Header bar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900">AI Resume Generator</h1>
            <p className="text-sm text-gray-500">Build unlimited, ATS-optimized resumes for free</p>
          </div>
          <button onClick={() => setEditModal(true)} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
            <Edit3 size={15} /> Manage Profiles
          </button>
        </div>
      </div>

      {/* Profile toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              className="appearance-none border border-gray-200 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:border-blue-500 bg-white min-w-[200px]"
              value={selectedProfileId || ''}
              onChange={e => e.target.value ? selectProfile(parseInt(e.target.value)) : null}
            >
              <option value="">— Load Profile —</option>
              {profiles.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <button onClick={() => { setCurrentProfile({ ...EXAMPLE_PROFILE }); setSelectedProfileId(null); showToast('Example profile loaded') }} className="flex items-center gap-1.5 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
            <Plus size={14} /> New Profile
          </button>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" checked className="rounded" readOnly /> Use as resume input
          </label>
          <div className="flex items-center gap-2 ml-auto">
            <button onClick={loadProfiles} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600" title="Refresh"><RefreshCw size={14} /></button>
            <button onClick={saveProfile} disabled={loading === 'save'} className="flex items-center gap-1.5 px-3 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">
              {loading === 'save' ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save
            </button>
            <button onClick={deleteProfile} disabled={!selectedProfileId || loading === 'delete'} className="flex items-center gap-1.5 px-3 py-2 text-sm bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 disabled:opacity-40">
              {loading === 'delete' ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />} Delete
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-2 gap-6">
        {/* Left: Preview */}
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-800">Selected Profile Preview</h2>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {(['preview', 'cover'] as const).map(t => (
                    <button key={t} onClick={() => setActiveTab(t)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === t ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                      {t === 'preview' ? 'Resume' : 'Cover Letter'}
                    </button>
                  ))}
                </div>
                {/* Template selector */}
                <select className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500" value={template} onChange={e => setTemplate(e.target.value)}>
                  {TEMPLATES.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
            </div>

            {activeTab === 'preview' ? (
              <div className="p-4 overflow-auto" ref={previewRef}>
                {generated && <AtsBar score={generated.atsScore} />}
                <ResumePreview profile={currentProfile} generated={generated} template={template} />
                {generated?.suggestions && generated.suggestions.length > 0 && (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-amber-700 font-semibold text-sm mb-2"><AlertCircle size={14} /> AI Suggestions</div>
                    <ul className="space-y-1">
                      {generated.suggestions.map((s, i) => <li key={i} className="text-xs text-amber-800 flex gap-2"><span className="text-amber-500">•</span>{s}</li>)}
                    </ul>
                  </div>
                )}
                {generated?.keywords && generated.keywords.length > 0 && (
                  <div className="mt-3 bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-xs font-semibold text-blue-700 mb-2">ATS Keywords Detected</p>
                    <div className="flex flex-wrap gap-1.5">
                      {generated.keywords.map(k => <span key={k} className="bg-white border border-blue-200 text-blue-700 px-2 py-0.5 rounded text-xs font-medium">{k}</span>)}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4">
                {coverLetter ? (
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex justify-between mb-3">
                      <h3 className="font-semibold text-gray-800">Cover Letter</h3>
                      <button onClick={() => navigator.clipboard.writeText(coverLetter)} className="flex items-center gap-1 text-xs text-blue-600 hover:underline"><Copy size={12} /> Copy</button>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{coverLetter}</p>
                  </div>
                ) : (
                  <div className="text-center py-16 text-gray-400">
                    <FileText size={40} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Click "Generate Cover Letter" to create one</p>
                  </div>
                )}
              </div>
            )}

            {/* Download buttons */}
            <div className="border-t border-gray-100 px-5 py-4 flex gap-3">
              <button onClick={downloadPdf} disabled={loading === 'pdf'} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-semibold hover:bg-red-100 disabled:opacity-50 transition-colors">
                {loading === 'pdf' ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} Download PDF
              </button>
              <button onClick={downloadDocx} disabled={loading === 'docx'} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-xl text-sm font-semibold hover:bg-blue-100 disabled:opacity-50 transition-colors">
                {loading === 'docx' ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} Download DOCX
              </button>
            </div>
          </div>
        </div>

        {/* Right: Job Description + AI */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-800">Job Description</h2>
              <p className="text-xs text-gray-400 mt-0.5">Paste the job posting to tailor your resume</p>
            </div>
            <div className="p-5">
              <textarea
                className="w-full h-52 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 resize-none text-gray-700 placeholder-gray-300"
                placeholder={`Role: Senior Software Engineer\nCompany: Acme Corp\n\nJob Description:\nWe're looking for...`}
                value={jobDescription}
                onChange={e => setJobDescription(e.target.value)}
              />
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => callAI('generate')}
                  disabled={!!loading}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {loading === 'generate' ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                  Generate Resume
                </button>
                <button
                  onClick={() => callAI('optimize')}
                  disabled={!!loading}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-50 transition-colors"
                >
                  {loading === 'optimize' ? <Loader2 size={16} className="animate-spin" /> : <Target size={16} />}
                  Optimize Resume
                </button>
                <button
                  onClick={() => callAI('cover-letter')}
                  disabled={!!loading}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 transition-colors"
                >
                  {loading === 'cover-letter' ? <Loader2 size={16} className="animate-spin" /> : <FileText size={16} />}
                  Generate Cover Letter
                </button>
              </div>
            </div>
          </div>

          {/* Profile quick-view */}
          {currentProfile.name && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-800 text-sm">Current Profile</h3>
                <button onClick={() => setEditModal(true)} className="text-xs text-blue-600 hover:underline flex items-center gap-1"><Edit3 size={12} /> Edit</button>
              </div>
              <div className="text-sm space-y-1 text-gray-600">
                <p className="font-semibold text-gray-900 text-base">{currentProfile.name}</p>
                {currentProfile.location && <p className="text-xs text-gray-400">{currentProfile.location}</p>}
                {currentProfile.email && <p className="text-xs">{currentProfile.email}</p>}
                {currentProfile.yearsOfExperience > 0 && <p className="text-xs">{currentProfile.yearsOfExperience} years of experience</p>}
                {currentProfile.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {currentProfile.skills.slice(0, 6).map(s => <span key={s} className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full">{s}</span>)}
                    {currentProfile.skills.length > 6 && <span className="text-xs text-gray-400">+{currentProfile.skills.length - 6} more</span>}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Resume version history placeholder */}
          {generated && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-800 text-sm mb-3 flex items-center gap-2"><Star size={14} className="text-yellow-500" /> Generated Resume Saved</h3>
              <p className="text-xs text-gray-500">This resume has been auto-saved to your session. Use the download buttons to export it.</p>
              <button
                onClick={async () => {
                  if (!generated) return
                  await apiFetch('/api/resumes', {
                    method: 'POST',
                    body: JSON.stringify({
                      profileId: selectedProfileId,
                      title: `${currentProfile.name} — ${new Date().toLocaleDateString()}`,
                      template,
                      content: generated,
                      jobDescription,
                      atsScore: generated.atsScore,
                      coverLetter,
                    }),
                  })
                  showToast('Resume saved to cloud!')
                }}
                className="mt-3 text-xs text-blue-600 hover:underline flex items-center gap-1"
              >
                <Save size={12} /> Save to cloud
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
