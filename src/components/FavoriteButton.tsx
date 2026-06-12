import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface FavoriteButtonProps {
  isFav: boolean;
  onToggle: (e: React.MouseEvent) => void;
  ariaLabel?: string;
}

export default function FavoriteButton({ 
  isFav, 
  onToggle, 
  ariaLabel = "Toggle favorite" 
}: FavoriteButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      whileHover={{ scale: 1.1 }}
      onClick={onToggle}
      className={`p-2.5 rounded-full transition-colors duration-200 shadow-sm border focus:outline-hidden cursor-pointer ${
        isFav 
          ? 'bg-rose-50 border-rose-100 text-rose-500 hover:bg-rose-100' 
          : 'bg-white/90 border-slate-100 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
      }`}
      aria-label={ariaLabel}
      id="favorite-toggle-btn"
    >
      <Heart 
        className={`w-5 h-5 transition-transform duration-300 ${isFav ? 'fill-current scale-105' : ''}`} 
      />
    </motion.button>
  );
}
