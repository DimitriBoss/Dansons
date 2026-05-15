import React from 'react';
import { Star } from 'lucide-react';
import { getStarArray, formatDate } from '../utils/helpers';

export default function ReviewCard({ review }) {
  const { full, half, empty } = getStarArray(review.rating);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-semibold">
            {review.userName.charAt(0)}
          </div>
          <div>
            <h4 className="text-white font-medium">{review.userName}</h4>
            <span className="text-xs text-white/50">{formatDate(review.date)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-0.5">
          {[...Array(full)].map((_, i) => (
            <Star key={`full-${i}`} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          ))}
          {half === 1 && (
            <div className="relative w-4 h-4">
               <Star className="w-4 h-4 text-white/20 absolute inset-0" />
               <div className="absolute inset-0 overflow-hidden w-[50%]">
                 <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
               </div>
            </div>
          )}
          {[...Array(empty)].map((_, i) => (
            <Star key={`empty-${i}`} className="w-4 h-4 text-white/20" />
          ))}
        </div>
      </div>
      
      <p className="text-white/80 text-sm leading-relaxed italic">
        "{review.comment}"
      </p>
    </div>
  );
}
