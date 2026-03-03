import { useState, useMemo } from 'react';
import { Search, Gamepad2, X, Maximize2, ArrowLeft, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './games.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => 
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-bottom border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setSelectedGame(null)}
          >
            <div className="p-2 bg-emerald-500 rounded-lg group-hover:rotate-12 transition-transform">
              <Gamepad2 className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tighter">NEXUS GAMES</span>
          </div>

          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search unblocked games..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-white/60">
            <a href="#" className="hover:text-white transition-colors">Trending</a>
            <a href="#" className="hover:text-white transition-colors">New</a>
            <a href="#" className="hover:text-white transition-colors">Categories</a>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <AnimatePresence mode="wait">
          {selectedGame ? (
            <motion.div
              key="player"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => setSelectedGame(null)}
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Library
                </button>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={toggleFullscreen}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                    title="Toggle Fullscreen"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className={`relative aspect-video glass-card overflow-hidden ${isFullscreen ? 'fixed inset-0 z-[100] rounded-none' : ''}`}>
                {isFullscreen && (
                  <button 
                    onClick={toggleFullscreen}
                    className="absolute top-6 right-6 z-[110] p-3 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                )}
                <iframe 
                  src={selectedGame.url}
                  className="game-iframe"
                  title={selectedGame.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 border-t border-white/5">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{selectedGame.title}</h1>
                  <p className="text-white/60 max-w-2xl">{selectedGame.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full text-sm font-medium border border-emerald-500/20">
                    Puzzle
                  </div>
                  <div className="px-4 py-2 bg-white/5 text-white/60 rounded-full text-sm font-medium border border-white/10">
                    Single Player
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <header className="mb-12">
                <h2 className="text-4xl font-bold tracking-tight mb-4">Library</h2>
                <p className="text-white/40">Explore our collection of {gamesData.length} unblocked games.</p>
              </header>

              {filteredGames.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredGames.map((game) => (
                    <motion.div
                      key={game.id}
                      layoutId={game.id}
                      onClick={() => handleGameSelect(game)}
                      className="glass-card group cursor-pointer overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={game.thumbnail} 
                          alt={game.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="p-4 bg-emerald-500 rounded-full scale-75 group-hover:scale-100 transition-transform duration-300">
                            <Play className="w-8 h-8 text-black fill-current" />
                          </div>
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-lg font-bold mb-1 group-hover:text-emerald-400 transition-colors">{game.title}</h3>
                        <p className="text-sm text-white/40 line-clamp-2">{game.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="p-6 bg-white/5 rounded-full mb-6">
                    <Search className="w-12 h-12 text-white/20" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">No games found</h3>
                  <p className="text-white/40">Try searching for something else or browse the full library.</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-all"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-white/40 text-sm">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5" />
            <span className="font-bold text-white/60">NEXUS GAMES</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p>© 2024 Nexus Games. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
