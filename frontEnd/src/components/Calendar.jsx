import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/helpers';

export default function Calendar({ selectedDate, onDateSelect, availableDates = [] }) {
  // Simplification pour la démo: on affiche toujours le mois en cours
  const today = new Date();
  const currentMonth = today.toLocaleString('fr-FR', { month: 'long', year: 'numeric' });
  
  // Générer les jours du mois actuel (simplifié)
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay === 0 ? 6 : firstDay - 1 }, (_, i) => i);
  
  const weekDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white capitalize">{currentMonth}</h3>
        <div className="flex gap-2">
          <button className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs font-medium text-white/50 py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {blanks.map(blank => (
          <div key={`blank-${blank}`} className="aspect-square" />
        ))}
        {days.map(day => {
          const isToday = day === today.getDate();
          const isSelected = selectedDate && selectedDate.getDate() === day;
          const hasCourse = availableDates.includes(day);
          
          return (
            <button
              key={day}
              onClick={() => onDateSelect && onDateSelect(new Date(today.getFullYear(), today.getMonth(), day))}
              className={cn(
                "aspect-square rounded-xl flex items-center justify-center text-sm relative transition-all",
                isSelected ? "bg-primary-500 text-white shadow-glow-primary" : 
                isToday ? "bg-white/10 text-white border border-white/20" : 
                "text-white/70 hover:bg-white/5 hover:text-white",
              )}
            >
              {day}
              {hasCourse && !isSelected && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-secondary-400"></span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
