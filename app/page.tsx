'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const [showLogin, setShowLogin] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6">
        <h1 className="text-5xl font-black text-white text-center">
          LINKA
        </h1>
        <p className="text-white text-center mt-2 text-lg">Connecte ce qui compte 🌍</p>
      </div>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
          
          {/* Toggle Buttons */}
          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setShowLogin(true)}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                showLogin 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => setShowLogin(false)}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                !showLogin 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Inscription
            </button>
          </div>

          {showLogin ? (
            /* LOGIN FORM */
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  placeholder="ton@email.com"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Mot de passe</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <Link 
                href="/feed"
                className="block w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl text-center hover:shadow-lg transition-all"
              >
                Se connecter
              </Link>
              <button className="w-full py-2 text-purple-600 font-semibold hover:underline">
                Mot de passe oublié?
              </button>
            </div>
          ) : (
            /* SIGNUP FORM */
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Nom complet</label>
                <input
                  type="text"
                  placeholder="Ton nom"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  placeholder="ton@email.com"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Mot de passe</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
              </div>
              <Link 
                href="/feed"
                className="block w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl text-center hover:shadow-lg transition-all"
              >
                Créer mon compte
              </Link>
              <p className="text-xs text-gray-500 text-center">
                En créant un compte, tu acceptes nos conditions d'utilisation
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-white">
        <p className="text-sm opacity-75">LINKA © 2026 - Connecte le monde 🌍</p>
      </div>
    </div>
  )
}
