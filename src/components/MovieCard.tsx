/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, PlusSquare, Share2, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../constants';

interface MovieCardProps {
  movie: Movie;
  isActive: boolean;
}

export default function MovieCard({ movie, isActive }: MovieCardProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden shrink-0 snap-start">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: isActive ? 1 : 1.1 }}
          transition={{ duration: 0.8 }}
          src={movie.imageUrl}
          alt={movie.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        {/* Overlays */}
        <div className="absolute inset-0 vertical-gradient-overlay opacity-90" />
        <div className="absolute inset-y-0 right-0 w-32 side-gradient-overlay opacity-60" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col justify-end px-6 pb-32">
        {/* Interaction Sidebar */}
        <div className="absolute right-4 bottom-48 flex flex-col items-center gap-6 z-20">
          <InteractionItem icon={Heart} label="Like" />
          <InteractionItem icon={PlusSquare} label="Save" />
          <InteractionItem icon={Share2} label="Share" />
        </div>

        {/* Film Metadata & CTA */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
           transition={{ delay: 0.2, duration: 0.5 }}
           className="max-w-md space-y-4"
        >
          {/* Genre Badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-container/30 border border-tertiary/20">
            <span className="text-[10px] font-bold tracking-widest text-tertiary uppercase">
              {movie.genre}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-headline text-5xl md:text-6xl font-bold leading-none tracking-tight text-on-surface whitespace-pre-line">
            {movie.title}
          </h1>

          {/* Logline */}
          <p className="text-on-surface-variant text-base leading-relaxed max-w-[85%]">
            {movie.logline}
          </p>

          {/* Actions */}
          <div className="pt-4 flex items-center gap-4">
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold px-8 py-4 rounded-full neon-glow transition-transform active:scale-95 flex items-center gap-2">
              <Play className="w-5 h-5 fill-current" />
              Watch Now
            </button>
            <button className="glass-panel text-on-surface border border-outline-variant/30 px-6 py-4 rounded-full font-medium transition-transform active:scale-95">
              More Info
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InteractionItem({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <button className="glass-panel w-14 h-14 rounded-full flex items-center justify-center border border-outline-variant/10 transition-transform active:scale-90 overflow-hidden">
        <Icon className="w-7 h-7 text-on-surface" />
      </button>
      <span className="text-[11px] font-medium tracking-wider text-on-surface-variant">
        {label}
      </span>
    </div>
  );
}
