import React from 'react';
import { Play, Pause, Heart } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';

export default function TrackCard({ track }) {
  const { playTrack, currentTrack, isPlaying } = usePlayer();

  const isCurrentTrack = currentTrack?.id === track.id;
  const isCurrentlyPlaying = isCurrentTrack && isPlaying;

  const artwork = track.artwork ? track.artwork['480x480'] : 'https://placehold.co/480x480/1a1a1a/FFF?text=Music';

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="group bg-surface p-4 rounded-lg hover:bg-surfaceHighlight transition-all duration-300 ease-in-out cursor-pointer relative" onClick={() => playTrack(track)}>
      <div className="relative aspect-square mb-4 rounded-md overflow-hidden shadow-lg">
        <img 
          src={artwork} 
          alt={track.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          onError={(e) => {
             e.target.onerror = null;
             e.target.src = 'https://placehold.co/480x480/1a1a1a/FFF?text=Music';
          }}
        />
        
        {/* Hover Play Button */}
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isCurrentTrack ? 'opacity-100 bg-black/60' : ''}`}>
          <button className="w-12 h-12 bg-channel-green rounded-full bg-brand text-white flex items-center justify-center hover:scale-110 transition shadow-xl">
             {isCurrentlyPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" className="ml-1" />}
          </button>
        </div>
      </div>

      <h3 className={`font-bold truncate mb-1 ${isCurrentTrack ? 'text-brand' : 'text-white'}`}>{track.title}</h3>
      <p className="text-sm text-textSecondary truncate">{track.user.name}</p>
      
      {/* Duration badge or heart */}
      <div className="mt-2 text-xs text-textSecondary flex justify-between items-center">
          <span>{formatDuration(track.duration)}</span>
          <button 
            onClick={(e) => {
                e.stopPropagation();
                const currentFavorites = JSON.parse(localStorage.getItem('beatme_favorites') || '[]');
                const isLiked = currentFavorites.some(f => f.id === track.id);
                let newFavorites;
                if (isLiked) {
                    newFavorites = currentFavorites.filter(f => f.id !== track.id);
                } else {
                    newFavorites = [...currentFavorites, track];
                }
                localStorage.setItem('beatme_favorites', JSON.stringify(newFavorites));
                // Force update (quick and dirty for this level of simplicity, or we could use a context/listener)
                window.dispatchEvent(new Event('storage'));
            }}
            className="hover:scale-110 transition"
          >
            <Heart size={16} className="text-textSecondary hover:text-brand" />
          </button> 
      </div>
    </div>
  );
}
