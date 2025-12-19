import React, { useState, useEffect } from 'react';
import TrackCard from '../components/TrackCard';
import { Heart } from 'lucide-react';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('beatme_favorites') || '[]');
    setFavorites(saved);
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-textSecondary">
        <Heart size={64} className="mb-4 opacity-20" />
        <h2 className="text-xl font-medium mb-2">No favorites yet</h2>
        <p>Like songs to see them here</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 flex items-center">
        <Heart className="mr-3 text-brand" fill="currentColor" /> 
        Your Favorites
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {favorites.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>
    </div>
  );
}
