// src/pages/Mining.jsx
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import MiningCard from '../components/MiningCard'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9000'

export default function Mining({ user }) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    axios
      .get(`${API_URL}/api/mining/history`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setHistory(res.data.history || []))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">⛏️ Minage</h1>
        <p className="text-gray-600 mb-8">
          Minez une fois toutes les 24h pour gagner des points. Maintenez votre série pour gagner plus !
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <MiningCard />

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">💡 Comment ça marche</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span>1️⃣</span>
                <span>Cliquez sur <b>Miner maintenant</b> une fois toutes les 24h</span>
              </li>
              <li className="flex items-start gap-2">
                <span>2️⃣</span>
                <span>Gagnez <b>10 points de base</b> + bonus de série</span>
              </li>
              <li className="flex items-start gap-2">
                <span>3️⃣</span>
                <span>Minez tous les jours pour augmenter votre série (max +40 pts)</span>
              </li>
              <li className="flex items-start gap-2">
                <span>4️⃣</span>
                <span>Si vous manquez un jour, votre série est remise à 1</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📜 Historique</h3>
          {loading ? (
            <div className="animate-pulse space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 bg-gray-100 rounded"></div>
              ))}
            </div>
          ) : history.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Aucun minage encore. Lancez-vous ! ⛏️</p>
          ) : (
            <div className="space-y-2">
              {history.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-gray-900">+{h.points} points</p>
                    <p className="text-xs text-gray-500">
                      Série de {h.streak} jour{h.streak > 1 ? 's' : ''}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">
                    {new Date(h.created_at).toLocaleString('fr-FR')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}