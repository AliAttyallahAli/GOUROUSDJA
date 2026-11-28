// src/components/MiningCard.jsx
import React, { useEffect, useState, useCallback } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9000'

export default function MiningCard({ compact = false }) {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)
  const [claiming, setClaiming] = useState(false)

  const getApi = useCallback(() => {
    const token = localStorage.getItem('accessToken')
    return axios.create({
      baseURL: API_URL,
      headers: { Authorization: `Bearer ${token}` }
    })
  }, [])

  const loadStatus = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getApi().get('/api/mining/status')
      setStatus(data)
    } catch (e) {
      console.error('Erreur mining status:', e)
    } finally {
      setLoading(false)
    }
  }, [getApi])

  useEffect(() => {
    loadStatus()
    const interval = setInterval(loadStatus, 30000)
    return () => clearInterval(interval)
  }, [loadStatus])

  const handleClaim = async () => {
    setClaiming(true)
    try {
      const { data } = await getApi().post('/api/mining/claim')
      setStatus((s) => ({
        ...s,
        canMine: false,
        points: data.totalPoints,
        streak: data.streak,
        remainingMs: 24 * 60 * 60 * 1000,
        nextMiningAt: data.nextMiningAt
      }))
      alert(`🎉 +${data.earned} points ! Série : ${data.streak} jours`)
      loadStatus()
    } catch (e) {
      alert(e.response?.data?.error || 'Erreur lors du minage')
    } finally {
      setClaiming(false)
    }
  }

  const formatRemaining = (ms) => {
    if (!ms || ms <= 0) return '00:00:00'
    const h = Math.floor(ms / 3600000)
    const m = Math.floor((ms % 3600000) / 60000)
    const s = Math.floor((ms % 60000) / 1000)
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  if (!status) {
    return (
      <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-2xl p-6 text-white">
        <div className="animate-pulse">
          <div className="h-6 bg-purple-700 rounded w-1/2 mb-4"></div>
          <div className="h-12 bg-purple-700 rounded mb-4"></div>
          <div className="h-10 bg-purple-700 rounded"></div>
        </div>
      </div>
    )
  }

  // Version compacte (pour Dashboard)
  if (compact) {
    return (
      <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-2xl p-4 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-purple-300">Minage quotidien</p>
            <p className="text-2xl font-bold">⛏️ {status.points} pts</p>
            <p className="text-xs text-purple-300">🔥 Série : {status.streak} jours</p>
          </div>
          <button
            onClick={handleClaim}
            disabled={!status.canMine || claiming}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold px-4 py-3 rounded-xl transition disabled:opacity-50"
          >
            {claiming ? '...' : status.canMine ? 'Miner' : formatRemaining(status.remainingMs)}
          </button>
        </div>
      </div>
    )
  }

  // Version complète
  return (
    <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">⛏️ Minage Quotidien</h2>
        <span className="text-sm bg-purple-700 px-3 py-1 rounded-full">
          🔥 {status.streak} jours
        </span>
      </div>

      <div className="text-4xl font-bold mb-1">{status.points}</div>
      <p className="text-purple-200 text-sm mb-6">Points accumulés</p>

      {status.canMine ? (
        <button
          onClick={handleClaim}
          disabled={claiming}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {claiming ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Minage...
            </>
          ) : (
            <>⛏️ Miner maintenant</>
          )}
        </button>
      ) : (
        <div className="text-center bg-purple-800/50 rounded-xl py-4">
          <p className="text-sm text-purple-200 mb-1">Prochain minage dans</p>
          <p className="text-2xl font-mono font-bold tracking-wider">
            {formatRemaining(status.remainingMs)}
          </p>
        </div>
      )}
    </div>
  )
}