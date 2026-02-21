'use client'

import Link from 'next/link'

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      type: 'like',
      avatar: '👩🏾',
      user: 'Sarah Konate',
      action: 'a aimé votre publication',
      time: 'Il y a 5 min',
      read: false
    },
    {
      id: 2,
      type: 'comment',
      avatar: '👨🏿',
      user: 'Mohamed Diallo',
      action: 'a commenté: "Super contenu!"',
      time: 'Il y a 15 min',
      read: false
    },
    {
      id: 3,
      type: 'follow',
      avatar: '👩🏾‍💼',
      user: 'Aminata Sy',
      action: 's\'est abonné(e) à votre profil',
      time: 'Il y a 1h',
      read: false
    },
    {
      id: 4,
      type: 'like',
      avatar: '👨🏾',
      user: 'Ibrahim Bah',
      action: 'a aimé votre publication',
      time: 'Il y a 2h',
      read: true
    },
    {
      id: 5,
      type: 'mention',
      avatar: '👩🏿',
      user: 'Fatoumata Diallo',
      action: 'vous a mentionné dans un commentaire',
      time: 'Il y a 5h',
      read: true
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/feed" className="text-2xl">←</Link>
            <h1 className="text-2xl font-black">Notifications</h1>
            <button className="text-sm font-semibold">Tout lire</button>
          </div>
        </div>
      </header>

      {/* Notifications List */}
      <div className="container mx-auto px-4 py-4">
        <div className="space-y-2">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex items-center gap-4 bg-white rounded-2xl p-4 hover:shadow-md transition-all ${
                !notif.read ? 'border-l-4 border-purple-600' : ''
              }`}
            >
              <div className="text-4xl">{notif.avatar}</div>
              <div className="flex-1">
                <p className="text-gray-900">
                  <span className="font-bold">{notif.user}</span>{' '}
                  <span className="text-gray-600">{notif.action}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
              </div>
              {notif.type === 'like' && <span className="text-2xl">❤️</span>}
              {notif.type === 'comment' && <span className="text-2xl">💬</span>}
              {notif.type === 'follow' && <span className="text-2xl">👤</span>}
              {notif.type === 'mention' && <span className="text-2xl">@</span>}
            </div>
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
