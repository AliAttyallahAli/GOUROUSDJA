// src/pages/PiLogin.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePi } from '../App'

export default function PiLogin() {
  const navigate = useNavigate()
  const { authenticateWithPi, piAvailable } = usePi()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handlePiLogin = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await authenticateWithPi()
      if (result) {
        navigate('/dashboard')
      } else {
        setError('Authentification échouée')
      }
    } catch (e) {
      setError(e.message || 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 px-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 max-w-md w-full border border-white/20">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <span className="text-4xl">π</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Connexion Pi</h1>
          <p className="text-purple-200">
            Connectez-vous avec votre compte Pi Network
          </p>
        </div>

        {!piAvailable && (
          <div className="bg-yellow-500/20 border border-yellow-500 rounded-xl p-4 mb-6">
            <p className="text-yellow-200 text-sm">
              ⚠️ Vous n'êtes pas dans le Pi Browser. Le SDK Pi n'est pas disponible.
              <br />
              Ouvrez cette app dans le Pi Browser pour vous connecter avec Pi.
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-xl p-4 mb-6">
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        <button
          onClick={handlePiLogin}
          disabled={loading || !piAvailable}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Connexion...
            </>
          ) : (
            <>
              <span className="text-2xl">π</span>
              Se connecter avec Pi
            </>
          )}
        </button>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/login')}
            className="text-purple-200 hover:text-white text-sm underline"
          >
            Ou se connecter avec téléphone/mot de passe
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/register')}
            className="text-purple-200 hover:text-white text-sm"
          >
            Pas encore de compte ? S'inscrire
          </button>
        </div>
      </div>
    </div>
  )
}