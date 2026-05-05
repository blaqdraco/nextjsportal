'use client'
import { useState, useMemo } from 'react'

export default function AdminPage() {
  const [secret, setSecret] = useState('')
  const [authed, setAuthed] = useState(false)
  const [visitors, setVisitors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('')
  const [sortKey, setSortKey] = useState('created_at')
  const [sortDir, setSortDir] = useState('desc')

  async function login(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/visitors?secret=${encodeURIComponent(secret)}`)
      if (!res.ok) {
        setError('Invalid secret key')
        setLoading(false)
        return
      }
      const data = await res.json()
      setVisitors(data)
      setAuthed(true)
    } catch {
      setError('Failed to connect')
    }
    setLoading(false)
  }

  async function clearAll() {
    if (!confirm('Delete ALL visitor records? This cannot be undone.')) return
    const res = await fetch(`/api/visitors?secret=${encodeURIComponent(secret)}`, { method: 'DELETE' })
    if (res.ok) setVisitors([])
  }

  async function refresh() {
    setLoading(true)
    const res = await fetch(`/api/visitors?secret=${encodeURIComponent(secret)}`)
    const data = await res.json()
    setVisitors(data)
    setLoading(false)
  }

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const filtered = useMemo(() => {
    const q = filter.toLowerCase()
    return visitors.filter(v =>
      !q ||
      (v.ip || '').includes(q) ||
      (v.country || '').toLowerCase().includes(q) ||
      (v.city || '').toLowerCase().includes(q) ||
      (v.device || '').toLowerCase().includes(q) ||
      (v.browser || '').toLowerCase().includes(q) ||
      (v.os || '').toLowerCase().includes(q) ||
      (v.page || '').toLowerCase().includes(q) ||
      (v.timezone || '').toLowerCase().includes(q)
    )
  }, [visitors, filter])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sortKey] ?? ''
      const bv = b[sortKey] ?? ''
      const cmp = String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  // Stats
  const totalVisits = visitors.length
  const uniqueIps = new Set(visitors.map(v => v.ip)).size
  const topCountry = useMemo(() => {
    const counts = {}
    visitors.forEach(v => { if (v.country) counts[v.country] = (counts[v.country] || 0) + 1 })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'
  }, [visitors])
  const mobileCount = visitors.filter(v => v.device === 'Mobile').length

  if (!authed) {
    return (
      <div className="relative z-10 min-h-screen bg-[#0a192f] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-[#112240] border border-cyan-900 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-white mb-1">Admin</h1>
          <p className="text-slate-400 text-sm mb-6">Visitor analytics dashboard</p>
          <form onSubmit={login} className="space-y-4">
            <input
              type="password"
              placeholder="Secret key"
              value={secret}
              onChange={e => setSecret(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[#0a192f] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              required
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  const SortIcon = ({ k }) => (
    <span className="ml-1 text-xs opacity-60">
      {sortKey === k ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}
    </span>
  )

  return (
    <div className="relative z-10 min-h-screen bg-[#0a192f] text-white px-4 py-8">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Visitor Analytics</h1>
            <p className="text-slate-400 text-sm mt-1">Real-time data from Supabase</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={refresh}
              className="px-4 py-2 rounded-lg bg-[#112240] border border-slate-700 hover:border-cyan-500 text-sm transition"
            >
              {loading ? 'Refreshing...' : '↻ Refresh'}
            </button>
            <button
              onClick={clearAll}
              className="px-4 py-2 rounded-lg bg-red-900/40 border border-red-800 hover:bg-red-900/70 text-sm transition"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Visits', value: totalVisits },
            { label: 'Unique IPs', value: uniqueIps },
            { label: 'Top Country', value: topCountry },
            { label: 'Mobile Visits', value: mobileCount },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[#112240] border border-cyan-900/50 rounded-xl p-4">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">{label}</p>
              <p className="text-2xl font-bold text-cyan-400">{value}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <input
          type="text"
          placeholder="Filter by IP, country, city, device, browser, page..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-[#112240] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#112240] text-slate-400 uppercase text-xs">
              <tr>
                {[
                  ['created_at', 'Time'],
                  ['ip', 'IP'],
                  ['country', 'Country'],
                  ['city', 'City'],
                  ['device', 'Device'],
                  ['browser', 'Browser'],
                  ['os', 'OS'],
                  ['page', 'Page'],
                  ['language', 'Lang'],
                  ['timezone', 'Timezone'],
                  ['screen_width', 'Screen'],
                ].map(([key, label]) => (
                  <th
                    key={key}
                    className="px-4 py-3 cursor-pointer hover:text-cyan-400 whitespace-nowrap select-none"
                    onClick={() => toggleSort(key)}
                  >
                    {label}<SortIcon k={key} />
                  </th>
                ))}
                <th className="px-4 py-3 whitespace-nowrap">Referrer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {sorted.length === 0 && (
                <tr>
                  <td colSpan={12} className="px-4 py-8 text-center text-slate-500">
                    {loading ? 'Loading...' : 'No records found'}
                  </td>
                </tr>
              )}
              {sorted.map((v) => (
                <tr key={v.id} className="bg-[#0a192f] hover:bg-[#112240] transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap text-slate-300">
                    {v.created_at ? new Date(v.created_at).toLocaleString() : '—'}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap font-mono text-cyan-400 text-xs">{v.ip || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{v.country || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{v.city || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{v.device || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{v.browser || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{v.os || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-cyan-300">{v.page || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{v.language || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-xs">{v.timezone || '—'}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-xs">
                    {v.screen_width && v.screen_height ? `${v.screen_width}×${v.screen_height}` : '—'}
                  </td>
                  <td className="px-4 py-3 max-w-xs truncate text-slate-500 text-xs">{v.referrer || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          {sorted.length} of {totalVisits} records
        </p>
      </div>
    </div>
  )
}
