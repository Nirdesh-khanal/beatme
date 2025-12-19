import React, { useState } from 'react';
import { searchTracks } from '../services/api';
import TrackCard from '../components/TrackCard';
import { Search as SearchIcon, Loader } from 'lucide-react';

export default function Search() {
  const [query, setQuery] = useState('');
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const results = await searchTracks(query);
      setTracks(results);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8 relative max-w-xl">
        <form onSubmit={handleSearch}>
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-textSecondary" size={20} />
            <input 
            type="text" 
            placeholder="What do you want to listen to?" 
            className="w-full bg-surface text-white py-3 pl-12 pr-4 rounded-full border border-transparent focus:border-brand focus:outline-none transition-all placeholder:text-textSecondary"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            />
        </form>
      </div>

      {loading && (
        <div className="flex justify-center mt-10">
            <Loader className="animate-spin text-brand" size={32} />
        </div>
      )}

      {searched && !loading && tracks.length === 0 && (
          <p className="text-textSecondary text-center mt-10">No results found for "{query}"</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {tracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>
    </div>
  );
}
