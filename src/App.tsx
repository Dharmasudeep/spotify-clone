import React from 'react';
import { Home, Search, Library, Plus, Heart, Clock3, Volume2, Maximize2, Play, SkipBack, SkipForward, Repeat, Shuffle, Mic2, ListMusic, MonitorSpeaker, Volume1 } from 'lucide-react';

function App() {
  return (
    <div className="h-screen bg-black text-white flex flex-col">
      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-black p-6 flex flex-col gap-6">
          <nav className="space-y-4">
            <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-white transition">
              <Home size={24} />
              <span className="font-semibold">Home</span>
            </a>
            <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-white transition">
              <Search size={24} />
              <span className="font-semibold">Search</span>
            </a>
            <a href="#" className="flex items-center gap-4 text-gray-300 hover:text-white transition">
              <Library size={24} />
              <span className="font-semibold">Your Library</span>
            </a>
          </nav>

          <div className="mt-4 space-y-4">
            <button className="flex items-center gap-4 text-gray-300 hover:text-white transition">
              <div className="p-1 bg-gray-300 rounded-sm">
                <Plus size={20} className="text-black" />
              </div>
              <span className="font-semibold">Create Playlist</span>
            </button>
            <button className="flex items-center gap-4 text-gray-300 hover:text-white transition">
              <div className="p-1 bg-gradient-to-br from-purple-700 to-blue-300 rounded-sm">
                <Heart size={20} className="text-white" />
              </div>
              <span className="font-semibold">Liked Songs</span>
            </button>
          </div>

          <div className="border-t border-gray-800 pt-4 mt-4">
            <div className="space-y-2">
              {['My Playlist #1', 'Chill Vibes', 'Rock Classics', 'Summer Hits', 'Workout Mix'].map((playlist) => (
                <a key={playlist} href="#" className="block text-gray-300 hover:text-white transition text-sm py-1">
                  {playlist}
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gradient-to-b from-purple-900 to-black p-8 overflow-y-auto">
          <header className="flex items-center justify-between mb-8">
            <div className="flex gap-4">
              <button className="rounded-full bg-black/40 p-1">
                <SkipBack size={24} />
              </button>
              <button className="rounded-full bg-black/40 p-1">
                <SkipForward size={24} />
              </button>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm font-semibold hover:scale-105 transition">Sign up</button>
              <button className="bg-white text-black rounded-full px-8 py-3 font-semibold hover:scale-105 transition">
                Log in
              </button>
            </div>
          </header>

          <section>
            <h1 className="text-2xl font-bold mb-6">Good evening</h1>
            <div className="grid grid-cols-3 gap-6">
              {[
                { name: 'Liked Songs', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
                { name: 'Daily Mix 1', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
                { name: 'Top Hits 2024', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
                { name: 'Discover Weekly', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop' },
                { name: 'Rock Classics', image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&h=300&fit=crop' },
                { name: 'Chill Mix', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop' },
              ].map((playlist) => (
                <div
                  key={playlist.name}
                  className="flex items-center bg-white/10 hover:bg-white/20 transition rounded-md overflow-hidden cursor-pointer group"
                >
                  <img src={playlist.image} alt={playlist.name} className="h-20 w-20 object-cover" />
                  <span className="font-semibold px-4">{playlist.name}</span>
                  <button className="ml-auto mr-4 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 transition">
                    <Play size={20} fill="black" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-bold mb-6">Made for you</h2>
            <div className="grid grid-cols-5 gap-6">
              {[
                { name: 'Daily Mix 1', description: 'Kendrick Lamar, J. Cole and more', image: 'https://images.unsplash.com/photo-1671726203638-83742a2721a1?w=300&h=300&fit=crop' },
                { name: 'Discover Weekly', description: 'Your weekly mixtape of fresh music', image: 'https://images.unsplash.com/photo-1671726203454-88bf4a32a3b2?w=300&h=300&fit=crop' },
                { name: 'Release Radar', description: 'Catch all the latest music', image: 'https://images.unsplash.com/photo-1671726203355-c4f1c7a2e226?w=300&h=300&fit=crop' },
                { name: 'Your Top Songs', description: 'Your most played tracks', image: 'https://images.unsplash.com/photo-1671726203552-1e421b2ee571?w=300&h=300&fit=crop' },
                { name: 'Chill Mix', description: 'Relaxing music for your day', image: 'https://images.unsplash.com/photo-1671726203622-db6d0a87531e?w=300&h=300&fit=crop' },
              ].map((mix) => (
                <div
                  key={mix.name}
                  className="bg-zinc-900 p-4 rounded-md hover:bg-zinc-800 transition cursor-pointer group"
                >
                  <div className="relative mb-4">
                    <img src={mix.image} alt={mix.name} className="w-full aspect-square object-cover rounded-md" />
                    <button className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 transition shadow-lg translate-y-2 group-hover:translate-y-0">
                      <Play size={20} fill="black" />
                    </button>
                  </div>
                  <h3 className="font-semibold mb-1">{mix.name}</h3>
                  <p className="text-sm text-gray-400">{mix.description}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Player */}
      <footer className="h-24 bg-zinc-900 border-t border-zinc-800 px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1671726203638-83742a2721a1?w=300&h=300&fit=crop"
            alt="Now playing"
            className="h-14 w-14 rounded"
          />
          <div>
            <h4 className="text-sm font-semibold">Song Name</h4>
            <p className="text-xs text-gray-400">Artist Name</p>
          </div>
          <button className="ml-4">
            <Heart size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 max-w-xl w-full">
          <div className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-white">
              <Shuffle size={20} />
            </button>
            <button className="text-gray-400 hover:text-white">
              <SkipBack size={20} />
            </button>
            <button className="bg-white rounded-full p-2">
              <Play size={24} fill="black" />
            </button>
            <button className="text-gray-400 hover:text-white">
              <SkipForward size={20} />
            </button>
            <button className="text-gray-400 hover:text-white">
              <Repeat size={20} />
            </button>
          </div>
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-gray-400">2:14</span>
            <div className="h-1 rounded-full bg-gray-600 relative flex-1">
              <div className="h-1 rounded-full bg-gray-200 w-1/3"></div>
            </div>
            <span className="text-xs text-gray-400">3:45</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-white">
            <Mic2 size={20} />
          </button>
          <button className="text-gray-400 hover:text-white">
            <ListMusic size={20} />
          </button>
          <button className="text-gray-400 hover:text-white">
            <MonitorSpeaker size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Volume1 size={20} />
            <div className="h-1 rounded-full bg-gray-600 w-24">
              <div className="h-1 rounded-full bg-gray-200 w-2/3"></div>
            </div>
          </div>
          <button className="text-gray-400 hover:text-white">
            <Maximize2 size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;