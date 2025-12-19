import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, ListMusic, Music } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex items-center space-x-4 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive ? 'bg-surfaceHighlight text-white' : 'text-textSecondary hover:text-white hover:bg-surfaceHighlight'}`}
      >
        <Icon size={24} className={isActive ? 'text-brand' : 'group-hover:text-white'} />
        <span className="font-medium">{label}</span>
      </Link>
    );
  };

  return (
    <div className="w-64 bg-black h-screen fixed hidden md:flex flex-col p-6 border-r border-surfaceHighlight z-40">
      <div className="flex items-center space-x-2 mb-10 px-2">
        <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center">
            <Music size={20} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tighter text-white">Beat<span className="text-brand">Me</span></h1>
      </div>

      <nav className="space-y-2 flex-1">
        <NavItem to="/" icon={Home} label="Home" />
        <NavItem to="/search" icon={Search} label="Search" />
        <NavItem to="/favorites" icon={Heart} label="Favorites" />
        <div className="border-t border-surfaceHighlight my-4 pt-4">
            <span className="text-xs font-bold text-textSecondary uppercase tracking-widest px-4 mb-2 block">Playlists</span>
            <NavItem to="/queue" icon={ListMusic} label="Queue" />
        </div>
      </nav>

      <div className="text-xs text-textSecondary px-4 pb-20">
        <p>Powered by Audius API</p>
      </div>
    </div>
  );
}
