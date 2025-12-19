import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, ListMusic } from 'lucide-react';

export default function MobileNav() {
  const location = useLocation();

  const NavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all ${isActive ? 'text-brand' : 'text-textSecondary'}`}
      >
        <Icon size={24} />
        <span className="text-[10px] mt-1">{label}</span>
      </Link>
    );
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-md border-t border-surfaceHighlight flex justify-around items-center p-2 z-40 md:hidden h-16 pb-safe">
      <NavItem to="/" icon={Home} label="Home" />
      <NavItem to="/search" icon={Search} label="Search" />
      <NavItem to="/favorites" icon={Heart} label="Favorites" />
      <NavItem to="/queue" icon={ListMusic} label="Queue" />
    </div>
  );
}
