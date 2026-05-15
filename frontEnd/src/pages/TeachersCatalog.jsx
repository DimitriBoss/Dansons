import React, { useRef } from 'react';
import TeacherCard from '../components/TeacherCard';
import { teachers } from '../data/mockData';
import { Users } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TeachersCatalog() {
  const container = useRef();

  useGSAP(() => {
    gsap.fromTo('.hero-text', 
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
    );

    gsap.fromTo('.gsap-stagger-item', 
      { y: 40, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.gsap-stagger-grid',
          start: 'top 95%',
          toggleActions: 'play reverse play reverse'
        },
        y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out'
      }
    );
  }, { scope: container });
  return (
    <div className="min-h-screen pt-24 pb-16" ref={container}>
      {/* Header */}
      <div className="bg-dark-950/50 border-b border-white/5 pb-8 mb-8">
        <div className="page-container">
          <h1 className="hero-text text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Nos Professeurs
          </h1>
          <p className="hero-text text-white/70 max-w-2xl text-lg">
            Découvrez notre équipe de passionnés, prêts à vous transmettre leur art et leur énergie. 
            Des experts reconnus dans leurs disciplines respectives.
          </p>
        </div>
      </div>

      <div className="page-container">
        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl text-white font-medium flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-400" />
              Tous les professeurs <span className="text-white/50 text-base font-normal">({teachers.length} profils)</span>
            </h2>
          </div>

          {teachers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gsap-stagger-grid">
              {teachers.map(teacher => (
                <div key={teacher.id} className="gsap-stagger-item">
                  <TeacherCard teacher={teacher} />
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <Users className="w-10 h-10 text-white/30" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">Aucun professeur trouvé</h3>
              <p className="text-white/60 mb-6 max-w-md mx-auto">
                Notre équipe s'agrandit, revenez très vite pour découvrir de nouveaux profils !
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
