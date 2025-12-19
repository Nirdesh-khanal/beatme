import React, { useEffect, useState } from 'react';
import { getTrendingTracks } from '../services/api';
import TrackCard from '../components/TrackCard';
import { Loader } from 'lucide-react';

export default function Home() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await getTrendingTracks(20);
        setTracks(data);
      } catch (error) {
        console.error("Failed to load trending", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader className="animate-spin text-brand" size={48} />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Trending Now</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {tracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>
    </div>
  );
}
