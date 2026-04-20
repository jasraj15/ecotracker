import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Leaf, LogOut, BarChart3, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className="sticky top-0 z-50 glass-panel mb-8 mx-4 mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-eco-primary" />
            <span className="font-bold text-xl tracking-tight text-white mix-blend-difference">EcoTrack</span>
          </div>
          
          <nav className="flex gap-4">
            <NavLink 
              to="/" 
              className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-eco-light/20 text-eco-dark' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <BarChart3 className="w-4 h-4" /> Dashboard
            </NavLink>
            <NavLink 
              to="/add" 
              className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${isActive ? 'bg-eco-light/20 text-eco-dark' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              <PlusCircle className="w-4 h-4" /> Add Groceries
            </NavLink>
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600">{user.email}</span>
            <button onClick={logout} className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
