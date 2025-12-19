import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { ListMusic, Play } from 'lucide-react';

export default function Queue() {
  const { queue, playTrack, currentTrack } = usePlayer();

  if (queue.length === 0 && !currentTrack) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-textSecondary">
        <ListMusic size={64} className="mb-4 opacity-20" />
        <h2 className="text-xl font-medium mb-2">Queue is empty</h2>
        <p>Add songs to the queue to see them here</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 flex items-center">
        <ListMusic className="mr-3 text-brand" /> 
        Play Queue
      </h2>

        {/* Current Track */}
      {currentTrack && (
        <div className="mb-8">
            <h3 className="text-xs uppercase tracking-widest text-textSecondary mb-4">Now Playing</h3>
            <div className="bg-surfaceHighlight/50 p-4 rounded-lg flex items-center space-x-4 border-l-4 border-brand">
                <img src={currentTrack.artwork ? currentTrack.artwork['150x150'] : ''} className="w-16 h-16 rounded object-cover" alt="" />
                <div>
                    <h4 className="font-bold text-xl">{currentTrack.title}</h4>
                    <p className="text-textSecondary">{currentTrack.user.name}</p>
                </div>
            </div>
        </div>
      )}

      {/* Up Next */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-textSecondary mb-4">Up Next</h3>
        {queue.length === 0 ? (
            <p className="text-textSecondary text-sm italic">Nothing up next.</p>
        ) : (
            <div className="space-y-2">
                {queue.map((track, i) => (
                    <div key={`${track.id}-${i}`} className="group flex items-center justify-between p-3 rounded-lg hover:bg-surfaceHighlight transition" onClick={() => playTrack(track)}>
                        <div className="flex items-center space-x-4">
                            <span className="text-textSecondary w-6 text-center text-sm">{i + 1}</span>
                            <img src={track.artwork ? track.artwork['150x150'] : ''} className="w-10 h-10 rounded object-cover" alt="" />
                            <div>
                                <h4 className="font-medium text-white group-hover:text-brand transition">{track.title}</h4>
                                <p className="text-xs text-textSecondary">{track.user.name}</p>
                            </div>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 p-2 text-white"><Play size={16} fill="white" /></button>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}
