
import { useEffect, useState } from 'react'
import type { NavFn, Resource, MockResource } from '../types'
import { CategoryBadge } from '../components/ui'
import { IcoSearch, IcoBookmark } from '../components/Icons'
import {getApprovedResources,createResource,} from '../services/api'
import { useSkillsBridge } from '../context/SkillsBridgeContext'

const CATEGORIES = ['All', 'Design', 'Tech', 'Business', 'Lifestyle']
const TYPES = ['All', 'YouTube', 'Website']

const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  YouTube: { bg: '#FCE7F3', color: '#DB2777' },
  Website: { bg: '#DBEAFE', color: '#2563EB' },
}

export default function Resources({ navigate }: { navigate: NavFn }) {
  const [activeCat, setActiveCat] = useState('All')
  const [activeType, setActiveType] = useState('All')
  const [search, setSearch] = useState('')
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Share Resource form
const [showShareForm, setShowShareForm] = useState(false)

const [formData, setFormData] = useState({
  title: '',
  description: '',
  url: '',
  type: 'YouTube' as 'YouTube' | 'Website',
  category: 'Tech',
})

const [submitting, setSubmitting] = useState(false)
const [submitMessage, setSubmitMessage] = useState('')
const [submitError, setSubmitError] = useState('')

  const { currentUser, savedResources, setSavedResources } = useSkillsBridge()

  useEffect(() => {
    let active = true

    const fetchResources = async () => {
      try {
        const data = await getApprovedResources()
        if (active) setResources(data)
      } catch {
        if (active) setError('Unable to load resources. Please try again.')
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchResources()

    return () => {
      active = false
    }
  }, [])

  const savedItems = new Set(savedResources.map(r => r.id))

  const filtered = resources.filter(r => {
    const author = r.user?.name || 'Community member'
    const matchCat = activeCat === 'All' || r.category === activeCat
    const matchType = activeType === 'All' || r.type === activeType
    const matchSearch =
      !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      author.toLowerCase().includes(search.toLowerCase())

    return matchCat && matchType && matchSearch
  })

  const toggleSave = (resource: Resource) => {
    const id = String(resource.resourceId)

    setSavedResources(prev => {
      const exists = prev.some(r => r.id === id)

      if (exists) {
        return prev.filter(r => r.id !== id)
      }

      const savedResource: MockResource = {
        id,
        title: resource.title,
        category: resource.category,
        type: resource.type,
        author: resource.user?.name || 'Community member',
        savedBy: 0,
        readTime: resource.type,
        saved: true,
      }

      return [...prev, savedResource]
    })
  }

  const handleShareResource = async (e: React.FormEvent) => {
  e.preventDefault()

  setSubmitMessage('')
  setSubmitError('')

  if (!currentUser?.userId) {
    setSubmitError('Please log in before sharing a resource.')
    return
  }

  if (!formData.title.trim() || !formData.description.trim() || !formData.url.trim()) {
    setSubmitError('Please fill in all fields.')
    return
  }

  try {
    new URL(formData.url)
  } catch {
    setSubmitError('Please enter a valid URL.')
    return
  }

  setSubmitting(true)

  try {
    await createResource({
      title: formData.title.trim(),
      description: formData.description.trim(),
      url: formData.url.trim(),
      type: formData.type,
      category: formData.category,
      user: {
        userId: currentUser.userId,
      },
    })

    setSubmitMessage('Resource submitted successfully! It will appear after admin approval.')

    setFormData({
      title: '',
      description: '',
      url: '',
      type: 'YouTube',
      category: 'Tech',
    })

    setShowShareForm(false)
  } catch (err) {
    console.error('Resource submission error:', err)
    setSubmitError('Unable to submit resource. Please try again.')
  } finally {
    setSubmitting(false)
  }
}

  return (
    <div className="max-w-5xl mx-auto animate-page pb-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Resources</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>
            Community-contributed learning materials
          </p>
        </div>
        <button
  className="btn btn-primary btn-sm"
  onClick={() => {
    setShowShareForm(true)
    setSubmitMessage('')
    setSubmitError('')
  }}
>
  + Share Resource
</button>
      </div>

{/* Share Resource Modal */}
{showShareForm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div
      className="w-full max-w-lg rounded-3xl p-6 shadow-xl"
      style={{ background: 'var(--card)', color: 'var(--navy)' }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold">Share a Resource</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Help your community discover something useful.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowShareForm(false)}
          className="btn btn-icon btn-ghost"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleShareResource} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Resource Title
          </label>
          <input
            className="input-field"
            placeholder="e.g. Java Programming Tutorial"
            value={formData.title}
            onChange={e =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            className="input-field min-h-24 resize-none"
            placeholder="What can someone learn from this resource?"
            value={formData.description}
            onChange={e =>
              setFormData({ ...formData, description: e.target.value })
            }
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Resource URL
          </label>
          <input
            type="url"
            className="input-field"
            placeholder="https://..."
            value={formData.url}
            onChange={e =>
              setFormData({ ...formData, url: e.target.value })
            }
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Resource Type
            </label>
            <select
              className="input-field"
              value={formData.type}
              onChange={e =>
                setFormData({
                  ...formData,
                  type: e.target.value as 'YouTube' | 'Website',
                })
              }
            >
              <option value="YouTube">YouTube</option>
              <option value="Website">Website</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Category
            </label>
            <select
              className="input-field"
              value={formData.category}
              onChange={e =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              {CATEGORIES.filter(c => c !== 'All').map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {submitError && (
          <p className="text-sm text-red-600">{submitError}</p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowShareForm(false)}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit Resource'}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

      {/* Search */}
      <div className="relative mb-5">
        <IcoSearch
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'var(--muted-light)' }}
        />
        <input
          className="input-field pl-9"
          placeholder="Search resources, authors…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Category filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {CATEGORIES.map(c => (
          <button
            key={c}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
            style={{
              background: activeCat === c ? 'var(--primary)' : '#fff',
              color: activeCat === c ? '#fff' : 'var(--muted)',
              border: `1.5px solid ${activeCat === c ? 'var(--primary)' : 'var(--border)'}`,
            }}
            onClick={() => setActiveCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Type filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {TYPES.map(t => (
          <button
            key={t}
            className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
            style={{
              background: activeType === t ? 'var(--navy)' : 'var(--bg)',
              color: activeType === t ? '#fff' : 'var(--muted)',
            }}
            onClick={() => setActiveType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Resource cards */}
      {loading ? (
        <div className="text-center py-16" style={{ color: 'var(--muted)' }}>
          Loading resources...
        </div>
      ) : error ? (
        <div className="text-center py-16 card rounded-3xl">
          <p style={{ color: 'var(--muted)' }}>{error}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-5">
            {filtered.map((r, i) => {
              const typeStyle = TYPE_COLORS[r.type] || {
                bg: 'var(--primary-pale)',
                color: 'var(--primary)',
              }

              const id = String(r.resourceId)
              const saved = savedItems.has(id)

              return (
                <div
                  key={r.resourceId}
                  className="card card-hover rounded-3xl p-5 flex flex-col gap-3"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="badge font-semibold"
                        style={{ background: typeStyle.bg, color: typeStyle.color }}
                      >
                        {r.type}
                      </span>
                      <CategoryBadge cat={r.category} />
                    </div>

                    <button
                      className="btn btn-icon btn-ghost flex-shrink-0"
                      onClick={() => toggleSave(r)}
                    >
                      <IcoBookmark
                        size={17}
                        style={{
                          color: saved ? 'var(--primary)' : 'var(--muted-light)',
                          fill: saved ? 'var(--primary)' : 'none',
                        }}
                      />
                    </button>
                  </div>

                  <h3
                    className="font-bold text-sm leading-snug"
                    style={{ color: 'var(--navy)' }}
                  >
                    {r.title}
                  </h3>

                  <p className="text-xs" style={{ color: 'var(--muted)' }}>
                    {r.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                    <span>Contributor: {r.user?.name || 'Community member'}</span>
                  </div>

                  <div className="flex items-center justify-end mt-auto">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Open Resource →
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 card rounded-3xl">
              <div className="text-4xl mb-3">📚</div>
              <div className="font-semibold" style={{ color: 'var(--navy)' }}>
                No resources found
              </div>
              <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
                Try different filters
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
