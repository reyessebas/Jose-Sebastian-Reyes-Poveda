/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import StatusBar from './components/StatusBar';
import BottomNav from './components/BottomNav';
import MovieCard from './components/MovieCard';
import { MOVIES } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState('feed');
  const [activeMovieIndex, setActiveMovieIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollTop, clientHeight } = scrollContainerRef.current;
      const index = Math.round(scrollTop / clientHeight);
      if (index !== activeMovieIndex) {
        setActiveMovieIndex(index);
      }
    }
  };

  return (
    <div className="relative h-screen w-full bg-surface-container-lowest text-on-surface overflow-hidden">
      <StatusBar />

      <AnimatePresence mode="wait">
        {activeTab === 'feed' && (
          <motion.div
            key="feed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth hide-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {MOVIES.map((movie, index) => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  isActive={activeMovieIndex === index} 
                />
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'discover' && (
          <motion.div
            key="discover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="h-full w-full pt-16 px-6 overflow-y-auto"
          >
            <h2 className="font-headline text-3xl font-bold mb-6">Discover</h2>
            <div className="grid grid-cols-2 gap-4 pb-32">
              {MOVIES.map((movie) => (
                <div key={movie.id} className="relative aspect-[2/3] rounded-2xl overflow-hidden group">
                  <img src={movie.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-[10px] font-bold text-tertiary uppercase tracking-tighter">{movie.genre}</p>
                    <p className="text-sm font-bold truncate pr-2">{movie.title.replace('\n', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full w-full pt-16 px-6 flex flex-col items-center"
          >
            <div className="w-24 h-24 rounded-full bg-surface-container-highest border-2 border-primary/30 mb-4 overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="profile" />
            </div>
            <h2 className="font-headline text-2xl font-bold">Cinema Enthusiast</h2>
            <p className="text-on-surface-variant text-sm mb-8">Member since 2024</p>
            
            <div className="w-full space-y-3">
              <div className="bg-surface-container rounded-2xl p-4 flex justify-between items-center">
                 <span>My Watchlist</span>
                 <span className="text-primary font-bold">12</span>
              </div>
              <div className="bg-surface-container rounded-2xl p-4 flex justify-between items-center">
                 <span>History</span>
                 <span className="opacity-50">View all</span>
              </div>
              <div className="bg-surface-container rounded-2xl p-4 flex justify-between items-center text-error">
                 <span>Log Out</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
