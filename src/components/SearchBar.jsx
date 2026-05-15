import React, { useState } from 'react';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import { cn } from '../utils/helpers';

export default function SearchBar({ onSearch, className }) {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ query, location });
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className={cn(
        "glass-strong rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2 max-w-4xl w-full mx-auto shadow-glow-primary/20",
        className
      )}
    >
      <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full border-b md:border-b-0 md:border-r border-white/10">
        <Search className="w-5 h-5 text-primary-400 shrink-0" />
        <input
          type="text"
          placeholder="Quel style de danse cherchez-vous ?"
          className="bg-transparent border-none outline-none text-white placeholder-white/50 w-full"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full">
        <MapPin className="w-5 h-5 text-secondary-400 shrink-0" />
        <input
          type="text"
          placeholder="Où ? (ex: Paris 11e)"
          className="bg-transparent border-none outline-none text-white placeholder-white/50 w-full"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="w-full md:w-auto flex items-center gap-2 px-2 pb-2 md:pb-0">
        <button 
          type="button"
          className="md:hidden p-3 rounded-xl glass text-white/80 hover:text-white"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>
        <button 
          type="submit"
          className="btn-primary flex-1 md:flex-none py-3 px-8 text-base"
        >
          Rechercher
        </button>
      </div>
    </form>
  );
}
