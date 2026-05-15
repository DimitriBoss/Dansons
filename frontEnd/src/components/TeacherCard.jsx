import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, PlayCircle, Award } from 'lucide-react';
import { danceStyles } from '../data/mockData';

export default function TeacherCard({ teacher }) {
  return (
    <Link to={`/teacher/${teacher.id}`} className="block group">
      <div className="glass-card p-6 h-full flex flex-col relative overflow-hidden">
        {/* Decorative background circle */}
        <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${teacher.bgGradient} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`}></div>

        <div className="flex items-start gap-4 mb-4 relative z-10">
          {/* Avatar */}
          <div className="relative">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${teacher.bgGradient} flex items-center justify-center text-2xl font-bold text-white shadow-lg transform group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300`}>
              {teacher.initials}
            </div>
            {teacher.rating >= 4.8 && (
              <div className="absolute -bottom-2 -right-2 bg-dark-950 rounded-full p-1 shadow-md">
                <div className="bg-gradient-to-r from-accent-500 to-yellow-400 w-6 h-6 rounded-full flex items-center justify-center">
                  <Award className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            )}
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-display font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
              {teacher.name}
            </h3>
            <p className="text-sm text-primary-300 font-medium mt-1">
              {teacher.experience} d'expérience
            </p>
            <div className="flex items-center gap-1.5 mt-2 text-sm text-white/70">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium text-white">{teacher.rating}</span>
              <span>({teacher.reviewCount} avis)</span>
            </div>
          </div>
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-2 mb-4 relative z-10">
          {teacher.specialty.map(styleId => {
            const style = danceStyles.find(s => s.id === styleId);
            return (
              <span key={styleId} className="badge bg-white/5 border-white/10 text-white/80">
                {style?.emoji} {style?.name}
              </span>
            );
          })}
        </div>

        {/* Bio */}
        <p className="text-white/60 text-sm line-clamp-3 mb-6 flex-1 relative z-10">
          {teacher.bio}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 relative z-10">
          <div className="flex flex-col">
            <span className="text-xs text-white/50 mb-1 flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Élèves
            </span>
            <span className="text-lg font-bold text-white">{teacher.studentCount}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-white/50 mb-1 flex items-center gap-1">
              <PlayCircle className="w-3.5 h-3.5" /> Cours
            </span>
            <span className="text-lg font-bold text-white">{teacher.courseCount} actifs</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
