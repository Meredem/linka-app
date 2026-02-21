'use client'

import Link from 'next/link'

export default function Profile() {
  const user = {
    name: 'Aboubacar Soumah',
    avatar: '😊',
    bio: 'Fondateur de LINKA 🚀 | Connecter les talents du monde entier 🌍',
    followers: 1234,
    following: 567,
    posts: 42
  }

  const myPosts = [
    { id: 1, content: 'Bienvenue sur mon profil LINKA!', likes: 45, time: 'Il y a 2h' },
    { id: 2, content: 'Nouvelle fonctionnalité en cours...', likes: 32, time: 'Il y a 5h' },
    { id: 3, content: 'La communauté LINKA grandit! 🎉', likes: 89, time: 'Il y a 1j' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/feed" className="text-2xl">←</Link>
            <h1 className="text-2xl font-black">Mon Profil</h1>
            <button className="text-2xl">⚙️</button>
          </div>
        </div>
      </header>

      {/* Cover Photo */}
      <div className="h-40 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"></div>

      {/* Profile Info */}
      <div className="container mx-auto px-4 -mt-16">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          
          {/* Avatar */}
          <div className="flex items-start gap-4">
            <div className="text-7xl -mt-12 bg-white rounded-full p-2 shadow-lg">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-black text-gray-900">{user.name}</h2>
              <p className="text-gray-600 mt-2">{user.bio}</p>
            </div>
            <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg transition-all">
              Modifier
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-6 pt-6 border-t border-gray-100">
            <div className="text-center">
              <p className="text-2xl font-black text-purple-600">{user.posts}</p>
              <p className="text-sm text-gray-600">Publications</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-purple-600">{user.followers}</p>
              <p className="text-sm text-gray-600">Abonnés</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-purple-600">{user.following}</p>
              <p className="text-sm text-gray-600">Abonnements</p>
            </div>
          </div>
        </div>

        {/* My Posts */}
        <div className="mt-6 space-y-4">
          <h3 className="text-xl font-bold text-gray-900">Mes publications</h3>
          
          {myPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl shadow-md p-6">
              <div className="flex items-start gap-3 mb-3">
                <div className="text-3xl">{user.avatar}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{user.name}</h4>
                  <p className="text-sm text-gray-500">{post.time}</p>
                </div>
              </div>
              <p className="text-gray-800 mb-3">{post.content}</p>
              <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
                <button className="flex items-center gap-2 text-gray-600">
                  <span className="text-xl">❤️</span>
                  <span className="font-semibold">{post.likes}</span>
                </button>
              </div>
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
            <Link href="/profile" className="flex flex-col items-center text-purple-600">
              <span className="text-2xl">👤</span>
              <span className="text-xs font-semibold">Profil</span>
            </Link>
          </div>
        </div>
      </nav>

    </div>
  )
}
