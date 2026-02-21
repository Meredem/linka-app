'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Messages() {
  const [conversations] = useState([
    {
      id: 1,
      name: 'Sarah Konate',
      avatar: '👩🏾',
      lastMessage: 'Salut! Comment vas-tu?',
      time: 'Il y a 5 min',
      unread: 2
    },
    {
      id: 2,
      name: 'Mohamed Diallo',
      avatar: '👨🏿',
      lastMessage: 'On se voit demain?',
      time: 'Il y a 1h',
      unread: 0
    },
    {
      id: 3,
      name: 'Aminata Sy',
      avatar: '👩🏾‍💼',
      lastMessage: 'Parfait! À bientôt 👍',
      time: 'Il y a 3h',
      unread: 0
    },
    {
      id: 4,
      name: 'Ibrahim Bah',
      avatar: '👨🏾',
      lastMessage: 'Tu as reçu mon message?',
      time: 'Hier',
      unread: 1
    }
  ])

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/feed" className="text-2xl">←</Link>
            <h1 className="text-2xl font-black">Messages</h1>
            <button className="text-2xl">✏️</button>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="container mx-auto px-4 py-4">
        <input
          type="text"
          placeholder="Rechercher une conversation..."
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
        />
      </div>

      {/* Conversations List */}
      <div className="container mx-auto px-4">
        <div className="space-y-2">
          {conversations.map((conv) => (
            <Link
              key={conv.id}
              href={`/messages/${conv.id}`}
              className="flex items-center gap-4 bg-white rounded-2xl p-4 hover:shadow-md transition-all"
            >
              <div className="text-4xl relative">
                {conv.avatar}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-gray-900 truncate">{conv.name}</h3>
                  <span className="text-xs text-gray-500">{conv.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
              </div>
              {conv.unread > 0 && (
                <div className="bg-purple-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {conv.unread}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-around py-3">
            <Link href="/feed" className="flex flex-col items-center text-gray-400 hover:text-purple-600 transition-colors">
              <span className="text-2xl">🏠</span>
              <span className="text-xs font-semibold">Accueil</span>
            </Link>
            <Link href="/explore" className="flex flex-col items-center text-gray-400 hover:text-purple-600 transition-colors">
              <span className="text-2xl">🔍</span>
              <span className="text-xs font-semibold">Explorer</span>
            </Link>
            <Link href="/live" className="flex flex-col items-center text-gray-400 hover:text-purple-600 transition-colors">
              <span className="text-2xl">📹</span>
              <span className="text-xs font-semibold">Live</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-gray-400 hover:text-purple-600 transition-colors">
              <span className="text-2xl">👤</span>
              <span className="text-xs font-semibold">Profil</span>
            </Link>
          </div>
        </div>
      </nav>

    </div>
  )
}
