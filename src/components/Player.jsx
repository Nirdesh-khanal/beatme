import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { Play, Pause, SkipForward, SkipBack, Volume2, Volume1, VolumeX } from 'lucide-react';
import { getStreamUrl } from '../services/api';

export default function Player() {
  const { 
    currentTrack, 
    isPlaying, 
    togglePlay, 
    volume, 
    adjustVolume, 
    currentTime, 
    duration, 
    seek, 
    playNext 
  } = usePlayer();

  if (!currentTrack) return null;

  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeek = (e) => {
    seek(e.target.value);
  };

  return (
    <div className="bg-surface border-t border-surfaceHighlight p-2 md:p-4 h-16 md:h-24 flex items-center justify-between shadow-2xl relative">
      {/* Track Info */}
      <div className="flex items-center w-2/3 md:w-1/3 space-x-3 md:space-x-4">
        <img 
          src={currentTrack.artwork ? currentTrack.artwork['150x150'] : 'https://placehold.co/150x150/1a1a1a/FFF?text=Music'} 
          alt={currentTrack.title} 
          className="w-10 h-10 md:w-14 md:h-14 rounded-md object-cover shadow-lg"
        />
        <div className="overflow-hidden">
          <h4 className="text-white font-medium text-sm md:text-base truncate max-w-[120px] md:max-w-xs">{currentTrack.title}</h4>
          <p className="text-textSecondary text-xs truncate hover:underline cursor-pointer">{currentTrack.user.name}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center w-auto md:w-1/3 absolute right-4 md:static top-1/2 -translate-y-1/2 md:translate-y-0">
        <div className="flex items-center space-x-4 md:space-x-6">
          <button className="text-textSecondary hover:text-white transition hidden md:block" onClick={() => {}}>
            <SkipBack size={20} />
          </button>
          <button 
            className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition shadow-lg"
            onClick={togglePlay}
          >
            {isPlaying ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" className="ml-0.5" />}
          </button>
          <button className="text-textSecondary hover:text-white transition hidden md:block" onClick={playNext}>
            <SkipForward size={20} />
          </button>
        </div>
        
        <div className="w-full hidden md:flex items-center space-x-2 text-xs text-textSecondary font-mono mt-2">
            <span>{formatTime(currentTime)}</span>
            <input 
                type="range" 
                min="0" 
                max={duration || 0} 
                value={currentTime} 
                onChange={handleSeek}
                className="w-full h-1 bg-surfaceHighlight rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:bg-brand"
            />
            <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume - Hide on Mobile */}
      <div className="hidden md:flex items-center justify-end w-1/3 space-x-3">
        {volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={(e) => adjustVolume(e.target.value)}
          className="w-24 h-1 bg-surfaceHighlight rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
        />
      </div>

      {/* Mobile Next Button (Optional/Extra) */}
      <button className="md:hidden text-white absolute right-16 top-1/2 -translate-y-1/2" onClick={playNext}>
         <SkipForward size={24} />
      </button>

      {/* Mobile Progress Bar (Absolute Top) */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-surfaceHighlight md:hidden">
         <div 
           className="h-full bg-brand transition-all duration-100" 
           style={{ width: `${(currentTime / duration) * 100}%` }}
         />
      </div>
    </div>
  );
}
