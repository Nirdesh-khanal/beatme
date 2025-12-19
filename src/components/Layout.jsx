import React from 'react';
import Sidebar from './Sidebar';
import Player from './Player';
import MobileNav from './MobileNav';
import { usePlayer } from '../context/PlayerContext';

export default function Layout({ children }) {
  const { currentTrack } = usePlayer();
  
  return (
    <div className="flex h-screen bg-background text-white overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 md:ml-64 relative h-full overflow-y-auto pb-40 md:pb-32 scroll-smooth">
        {/* Top Gradient Overlay */}
        <div className="absolute top-0 w-full h-64 bg-linear-to-b from-[#330033]/50 to-transparent pointer-events-none z-0" />
        
        <main className="relative z-10 p-4 md:p-8">
            {children}
        </main>
      </div>
      
      {/* Player showing above mobile nav if track is playing */}
      <div className={`fixed bottom-16 md:bottom-0 left-0 right-0 z-50 ${currentTrack ? 'block' : 'hidden'} md:block`}>
         <Player />
      </div>
      
      <MobileNav />
    </div>
  );
}
