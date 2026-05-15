import React from 'react';
import { danceStyles, levels } from '../data/mockData';
import { cn } from '../utils/helpers';

export default function FilterPanel({ filters, setFilters, className }) {
  const handleStyleChange = (styleId) => {
    setFilters(prev => ({
      ...prev,
      style: prev.style === styleId ? 'all' : styleId
    }));
  };

  const handleLevelChange = (levelId) => {
    setFilters(prev => ({
      ...prev,
      level: prev.level === levelId ? 'all' : levelId
    }));
  };

  return (
    <div className={cn("glass-strong rounded-2xl p-6 h-fit", className)}>
      <h3 className="text-lg font-bold text-white mb-6">Filtres</h3>

      {/* Styles */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-white/70 mb-3 uppercase tracking-wider">Styles de danse</h4>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => handleStyleChange('all')}
            className={cn(
              "text-left px-3 py-2 rounded-lg text-sm transition-colors",
              filters.style === 'all' ? "bg-primary-500/20 text-primary-300" : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            Tous les styles
          </button>
          {danceStyles.map(style => (
            <button
              key={style.id}
              onClick={() => handleStyleChange(style.id)}
              className={cn(
                "text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2",
                filters.style === style.id ? "bg-primary-500/20 text-primary-300" : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <span>{style.emoji}</span> {style.name}
            </button>
          ))}
        </div>
      </div>

      {/* Niveaux */}
      <div>
        <h4 className="text-sm font-semibold text-white/70 mb-3 uppercase tracking-wider">Niveaux</h4>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => handleLevelChange('all')}
            className={cn(
              "text-left px-3 py-2 rounded-lg text-sm transition-colors",
              filters.level === 'all' ? "bg-secondary-500/20 text-secondary-300" : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            Tous niveaux
          </button>
          {levels.map(level => (
            <button
              key={level.id}
              onClick={() => handleLevelChange(level.id)}
              className={cn(
                "text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2",
                filters.level === level.id ? "bg-secondary-500/20 text-secondary-300" : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <span>{level.icon}</span> {level.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
