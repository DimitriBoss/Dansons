import React from 'react';
import { cn } from '../utils/helpers';
import * as Icons from 'lucide-react';

export default function StatsCard({ stat }) {
  const Icon = Icons[stat.icon] || Icons.Activity;

  return (
    <div className="glass-card p-6 flex items-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-primary-500/20 flex items-center justify-center text-primary-400">
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <p className="text-white/50 text-sm font-medium mb-1">{stat.label}</p>
        <p className="text-2xl font-display font-bold text-white">{stat.value}</p>
      </div>
    </div>
  );
}
