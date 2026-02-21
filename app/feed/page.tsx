'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Feed() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Sarah Konate',
      avatar: '👩🏾',
      time: 'Il y a 5 min',
      content: 'Super excité de rejoindre LINKA! La communauté est incroyable 🔥',
      likes: 24,
      comments: 5,
      image: null
    },
    {
      id: 2,
      author: 'Mohamed Diallo',
      avatar: '👨🏿',
      time: 'Il y a 15 min',
      content: 'Qui est prêt pour le match ce soir? ⚽',
      likes: 18,
      comments: 12,
      image: null
    },
    {
      id: 3,
      author: 'Aminata Sy',
      avatar: '👩🏾‍💼',
      time: 'Il y a 1h',
      content: 'Nouveau projet en cours! Restez connectés 💼✨',
      likes: 42,
      comments: 8,
      image: null
    }
  ])

  const [newPost, setNewPost] = useState('')

  const addPost = () => {
    if (newPost.trim()) {
      setPosts([
        {
          id: Date.now(),
          author: 'Moi',
          avatar: '😊',
          time: 'À l\'instant',
          content: newPost,
          likes: 0,
          comments: 0,
          image: null
        },
        ...posts
      ])
      setNewPost('')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black">LINKA</h1>
            <div className="flex gap-4">
              <Link href="/profile" className="text-2xl">👤</Link>
              <Link href="/messages" className="text-2xl relative">
                💬
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </Link>
              <Link href="/notifications" className="text-2xl relative">
                🔔
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">5</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        
        {/* New Post Box */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">😊</div>
            <div className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Quoi de neuf?"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none resize-none"
                rows={3}
              />
              <div className="flex gap-2 mt-4">
                <button className="text-2xl hover:scale-110 transition-transform">📷</button>
                <button className="text-2xl hover:scale-110 transition-transform">🎥</button>
                <button className="text-2xl hover:scale-110 transition-transform">😊</button>
                <button 
                  onClick={addPost}
                  className="ml-auto px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg transition-all"
                >
                  Publier
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stories */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-6 overflow-x-auto">
          <div className="flex gap-4">
            {['Toi', 'Sarah', 'Mohamed', 'Aminata', 'Ibrahim', 'Fatoumata'].map((name, i) => (
              <div key={i} className="flex flex-col items-center min-w-[80px] cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 p-1">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-2xl">
                    {i === 0 ? '😊' : ['👩🏾', '👨🏿', '👩🏾‍💼', '👨🏾', '👩🏿'][i - 1]}
                  </div>
                </div>
                <p className="text-xs mt-1 font-semibold">{name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow">
              
              {/* Post Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{post.avatar}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{post.author}</h3>
                  <p className="text-sm text-gray-500">{post.time}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600 text-2xl">⋯</button>
              </div>

              {/* Post Content */}
              <p className="text-gray-800 mb-4">{post.content}</p>

              {/* Post Actions */}
              <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                <button className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <span className="text-xl">❤️</span>
                  <span className="font-semibold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <span className="text-xl">💬</span>
                  <span className="font-semibold">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors">
                  <span className="text-xl">🔄</span>
                  <span className="font-semibold">Partager</span>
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
            <Link href="/feed" className="flex flex-col items-center text-purple-600">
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
