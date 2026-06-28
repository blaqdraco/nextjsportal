'use client'
import { useState, useMemo, lazy, Suspense, useEffect } from 'react'
import { classifyVisitor } from '@/lib/visitor-filters'
const VisitorMap = lazy(() => import('../components/VisitorMap'))

export default function AdminPage() {
  const [secret, setSecret] = useState('')
  const [authed, setAuthed] = useState(false)
  const [visitors, setVisitors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('')
  const [trafficFilter, setTrafficFilter] = useState('human')
  const [sortKey, setSortKey] = useState('created_at')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 25
  const [selectedIds, setSelectedIds] = useState(new Set())

  // Clear selection when navigating to a different page
  useEffect(() => {
    setSelectedIds(new Set())
  }, [page])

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
    setPage(1)
  }

  const classifiedVisitors = useMemo(
    () => visitors.map(v => ({ ...v, trafficType: classifyVisitor(v) })),
    [visitors]
  )

  const humanVisitors = useMemo(
    () => classifiedVisitors.filter(v => v.trafficType === 'human'),
    [classifiedVisitors]
  )

  const botVisitors = useMemo(
    () => classifiedVisitors.filter(v => v.trafficType === 'bot'),
    [classifiedVisitors]
  )

  const activeVisitors = trafficFilter === 'bot' ? botVisitors : humanVisitors

  const filtered = useMemo(() => {
    const q = filter.toLowerCase()
    return activeVisitors.filter(v =>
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
  }, [activeVisitors, filter])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sortKey] ?? ''
      const bv = b[sortKey] ?? ''
      const cmp = String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const pageIds = paginated.map(v => v.id)
  const allPageSelected = pageIds.length > 0 && pageIds.every(id => selectedIds.has(id))

  function toggleRow(id) {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function togglePageAll() {
    if (allPageSelected) {
      setSelectedIds(prev => {
        const next = new Set(prev)
        pageIds.forEach(id => next.delete(id))
        return next
      })
    } else {
      setSelectedIds(prev => {
        const next = new Set(prev)
        pageIds.forEach(id => next.add(id))
        return next
      })
    }
  }

  async function deleteSelected() {
    const ids = [...selectedIds]
    if (ids.length === 0) return
    if (!confirm(`Delete ${ids.length} selected record${ids.length !== 1 ? 's' : ''}? This cannot be undone.`)) return
    const res = await fetch(`/api/visitors?secret=${encodeURIComponent(secret)}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids }),
    })
    if (res.ok) {
      setVisitors(prev => prev.filter(v => !selectedIds.has(v.id)))
      setSelectedIds(new Set())
    }
  }

  // Stats
  const statsSource = trafficFilter === 'bot' ? botVisitors : humanVisitors
  const totalVisits = statsSource.length
  const uniqueIps = new Set(statsSource.map(v => v.ip)).size
  const topCountry = useMemo(() => {
    const counts = {}
    statsSource.forEach(v => { if (v.country) counts[v.country] = (counts[v.country] || 0) + 1 })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'
  }, [statsSource])
  const mobileCount = statsSource.filter(v => v.device === 'Mobile').length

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
        <div className="flex flex-wrap gap-2 mb-4">
          {[
            { key: 'human', label: `Human (${humanVisitors.length})` },
            { key: 'bot', label: `Bots (${botVisitors.length})` },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setTrafficFilter(key); setPage(1) }}
              className={`px-4 py-2 rounded-lg border text-sm transition ${
                trafficFilter === key
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 font-semibold'
                  : 'bg-[#112240] border-slate-700 text-slate-400 hover:border-cyan-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: trafficFilter === 'bot' ? 'Bot Visits' : 'Human Visits', value: totalVisits },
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

        {/* Visitor Map */}
        <div className="mb-8">
          <Suspense fallback={
            <div className="bg-[#112240] border border-cyan-900/50 rounded-2xl h-64 flex items-center justify-center text-slate-500 text-sm">
              Loading map...
            </div>
          }>
            <VisitorMap visitors={humanVisitors} />
          </Suspense>
        </div>

        {/* Filter */}
        <input
          type="text"
          placeholder="Filter by IP, country, city, device, browser, page..."
          value={filter}
          onChange={e => { setFilter(e.target.value); setPage(1) }}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-[#112240] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />

        {/* Selection action bar */}
        <div className="flex items-center justify-between mb-2 min-h-[36px]">
          <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-slate-400">
            <input
              type="checkbox"
              checked={allPageSelected}
              onChange={togglePageAll}
              className="w-4 h-4 rounded border-slate-600 accent-cyan-500 cursor-pointer"
            />
            Select all on page
            {selectedIds.size > 0 && (
              <span className="ml-1 text-cyan-400 font-semibold">({selectedIds.size} selected)</span>
            )}
          </label>
          {selectedIds.size > 0 && (
            <button
              onClick={deleteSelected}
              className="px-4 py-1.5 rounded-lg bg-red-900/40 border border-red-700 hover:bg-red-900/70 text-sm text-red-300 font-semibold transition"
            >
              Delete {selectedIds.size} selected
            </button>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#112240] text-slate-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 w-10"></th>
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
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={13} className="px-4 py-8 text-center text-slate-500">
                    {loading ? 'Loading...' : 'No records found'}
                  </td>
                </tr>
              )}
              {paginated.map((v) => (
                <tr key={v.id} className={`transition-colors ${selectedIds.has(v.id) ? 'bg-cyan-900/20' : 'bg-[#0a192f] hover:bg-[#112240]'}`}>
                  <td className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(v.id)}
                      onChange={() => toggleRow(v.id)}
                      className="w-4 h-4 rounded border-slate-600 accent-cyan-500 cursor-pointer"
                    />
                  </td>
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

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
          <p className="text-slate-500 text-xs">
            {sorted.length === 0 ? '0' : `${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, sorted.length)}`} of {sorted.length} records
            {sorted.length !== activeVisitors.length && ` (filtered from ${activeVisitors.length})`}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="px-2 py-1.5 rounded bg-[#112240] border border-slate-700 text-xs text-slate-400 hover:border-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >«</button>
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded bg-[#112240] border border-slate-700 text-xs text-slate-400 hover:border-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >‹ Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && p - arr[idx - 1] > 1) acc.push('…')
                acc.push(p)
                return acc
              }, [])
              .map((p, idx) =>
                p === '…' ? (
                  <span key={`ellipsis-${idx}`} className="px-2 text-slate-600 text-xs">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-3 py-1.5 rounded border text-xs transition ${
                      page === p
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 font-semibold'
                        : 'bg-[#112240] border-slate-700 text-slate-400 hover:border-cyan-500'
                    }`}
                  >{p}</button>
                )
              )
            }
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded bg-[#112240] border border-slate-700 text-xs text-slate-400 hover:border-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >Next ›</button>
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="px-2 py-1.5 rounded bg-[#112240] border border-slate-700 text-xs text-slate-400 hover:border-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >»</button>
          </div>
        </div>
      </div>
    </div>
  )
}
