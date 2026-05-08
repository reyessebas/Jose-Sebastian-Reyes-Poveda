/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PlayCircle, Compass, User } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'feed', label: 'Feed', icon: PlayCircle },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40">
      <nav className="glass-panel rounded-full px-8 py-4 border border-outline-variant/10 flex justify-between items-center shadow-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                isActive ? 'text-primary' : 'text-on-surface opacity-60 hover:opacity-100'
              }`}
            >
              <div className="relative">
                {isActive && (
                  <motion.div
                    layoutId="nav-bg"
                    className="absolute inset-0 bg-primary/20 blur-md rounded-full scale-150"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-6 h-6 relative z-10 ${isActive ? 'fill-primary/20' : ''}`} />
              </div>
              <span className="text-[10px] font-bold tracking-wide uppercase">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
