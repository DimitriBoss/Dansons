import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import CourseCard from '../components/CourseCard';
import { courses, danceStyles } from '../data/mockData';
import { filterCourses } from '../utils/helpers';
import { SlidersHorizontal, X } from 'lucide-react';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStyle = searchParams.get('style') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [filters, setFilters] = useState({
    style: initialStyle,
    level: 'all',
    search: initialQuery,
    priceRange: null
  });

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [filteredCourses, setFilteredCourses] = useState(courses);

  useEffect(() => {
    setFilteredCourses(filterCourses(courses, filters));
  }, [filters]);

  const handleSearch = ({ query }) => {
    setFilters(prev => ({ ...prev, search: query }));
  };

  const activeStyleName = filters.style !== 'all' 
    ? danceStyles.find(s => s.id === filters.style)?.name 
    : 'Tous les cours';

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header compact pour le catalogue */}
      <div className="bg-dark-950/50 border-b border-white/5 pb-8 mb-8">
        <div className="page-container">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            Catalogue de cours
          </h1>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="page-container flex flex-col lg:flex-row gap-8">
        {/* Filtres Desktop */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-28">
            <FilterPanel filters={filters} setFilters={setFilters} />
          </div>
        </aside>

        {/* Bouton Filtres Mobile */}
        <div className="lg:hidden flex items-center justify-between mb-4">
          <h2 className="text-white font-medium">{filteredCourses.length} résultats</h2>
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="btn-secondary py-2 px-4 flex items-center gap-2 text-sm"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filtres
          </button>
        </div>

        {/* Modal Filtres Mobile */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            <div className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)} />
            <div className="relative w-4/5 max-w-sm h-full glass-strong overflow-y-auto animate-slide-up">
              <div className="p-4 flex justify-end">
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 bg-white/10 rounded-full text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterPanel filters={filters} setFilters={setFilters} className="border-none shadow-none bg-transparent" />
            </div>
          </div>
        )}

        {/* Liste des cours */}
        <main className="flex-1">
          <div className="mb-6 hidden lg:block">
            <h2 className="text-xl text-white font-medium">
              {activeStyleName} <span className="text-white/50 text-base font-normal">({filteredCourses.length} résultats)</span>
            </h2>
          </div>

          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                <div key={course.id} className="animate-fade-in-up">
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <SlidersHorizontal className="w-10 h-10 text-white/30" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">Aucun cours trouvé</h3>
              <p className="text-white/60 mb-6 max-w-md mx-auto">
                Nous n'avons pas trouvé de cours correspondant à vos critères. Essayez de modifier vos filtres.
              </p>
              <button 
                onClick={() => setFilters({ style: 'all', level: 'all', search: '', priceRange: null })}
                className="btn-primary"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
