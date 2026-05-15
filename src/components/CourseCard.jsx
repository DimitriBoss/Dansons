import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, MapPin } from 'lucide-react';
import { danceStyles } from '../data/mockData';
import { getTeacherById } from '../utils/helpers';
import { teachers } from '../data/mockData';

export default function CourseCard({ course }) {
  const teacher = getTeacherById(teachers, course.teacherId);
  const style = danceStyles.find(s => s.id === course.style);

  // Pour l'image de fond (placeholder stylisé en attendant des vraies images)
  const bgColors = {
    afro: 'from-amber-900/40 to-orange-900/40',
    hiphop: 'from-red-900/40 to-pink-900/40',
    contemporain: 'from-blue-900/40 to-cyan-900/40',
    salsa: 'from-rose-900/40 to-red-900/40',
    kizomba: 'from-purple-900/40 to-pink-900/40',
  };

  const currentBg = bgColors[course.style] || 'from-gray-900/40 to-gray-800/40';

  return (
    <Link to={`/course/${course.id}`} className="block group">
      <div className="glass-card overflow-hidden h-full flex flex-col relative">
        {/* Featured Badge */}
        {course.featured && (
          <div className="absolute top-4 right-4 z-10 bg-accent-500 text-dark-950 text-xs font-bold px-3 py-1 rounded-full shadow-glow-accent">
            Populaire
          </div>
        )}

        {/* Image/Header Area */}
        <div className={`h-48 relative overflow-hidden bg-gradient-to-br ${currentBg} flex flex-col justify-end p-4`}>
          {/* Abstract pattern via CSS */}
          <div className="absolute inset-0 bg-mesh opacity-50 group-hover:scale-105 transition-transform duration-700"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent"></div>
          
          <div className="relative z-10 flex justify-between items-end">
            <div>
              <span className="badge-primary mb-2">
                {style?.emoji} {style?.name}
              </span>
              <h3 className="text-xl font-display font-bold text-white line-clamp-1 group-hover:text-primary-300 transition-colors">
                {course.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <p className="text-white/70 text-sm line-clamp-2 mb-4 flex-1">
            {course.shortDescription}
          </p>

          <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-white/60">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-primary-400" />
              <span>{course.duration} min</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-secondary-400" />
              <span>{course.level === 'tous' ? 'Tous niveaux' : course.level}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-accent-400" />
              <span className="truncate">{course.location.split(' - ')[1] || course.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>{course.rating} ({course.reviewCount})</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${teacher?.bgGradient} flex items-center justify-center text-xs font-bold text-white shadow-md`}>
                {teacher?.initials}
              </div>
              <span className="text-sm font-medium text-white/90">{teacher?.name}</span>
            </div>
            <div className="text-lg font-bold text-white">
              {course.price} XOF
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
