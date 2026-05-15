import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Star } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import CourseCard from '../components/CourseCard';
import TeacherCard from '../components/TeacherCard';
import { courses, teachers, danceStyles, testimonials } from '../data/mockData';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAuth } from '../context/AuthContext';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const featuredCourses = courses.filter(c => c.featured).slice(0, 3);
  const featuredTeachers = teachers.slice(0, 4);

  const container = useRef();

  useGSAP(() => {
    // Hero animations
    gsap.fromTo('.hero-element', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }
    );

    // Simple reveal for section headers or single blocks
    gsap.utils.toArray('.gsap-reveal').forEach((elem) => {
      gsap.fromTo(elem, 
        { y: 40, opacity: 0 },
        {
          scrollTrigger: { 
            trigger: elem, 
            start: 'top 95%',
            toggleActions: 'play reverse play reverse'
          },
          y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
        }
      );
    });

    // Stagger grids
    gsap.utils.toArray('.gsap-stagger-grid').forEach((grid) => {
      const items = grid.querySelectorAll('.gsap-stagger-item');
      if (items.length > 0) {
        gsap.fromTo(items, 
          { y: 40, opacity: 0 },
          {
            scrollTrigger: { 
              trigger: grid, 
              start: 'top 95%',
              toggleActions: 'play reverse play reverse'
            },
            y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out',
          }
        );
      }
    });
  }, { scope: container });

  const handleSearch = ({ query, location }) => {
    navigate(`/catalog?q=${encodeURIComponent(query)}&loc=${encodeURIComponent(location)}`);
  };

  return (
    <div className="flex flex-col min-h-screen" ref={container}>
      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex items-center justify-center pt-28 pb-32 md:pb-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-dark-950">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/40 via-dark-950 to-dark-950"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[120px] mix-blend-screen animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary-500/20 rounded-full blur-[150px] mix-blend-screen animate-float-delayed"></div>
          <div className="absolute inset-0 bg-grid opacity-20"></div>
        </div>

        <div className="page-container relative z-10 flex flex-col items-center text-center">
          <div className="hero-element inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary-500/30 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse"></span>
            <span className="text-sm font-medium text-white/90">Nouvelle saison • Inscriptions ouvertes</span>
          </div>

          <h1 className="hero-element text-5xl md:text-7xl font-display font-black text-white mb-6 tracking-tight text-balance">
            Libérez votre <br className="hidden md:block" />
            <span className="gradient-text">énergie créative</span>
          </h1>

          <p className="hero-element text-lg md:text-xl text-white/70 max-w-2xl mb-12 text-balance">
            Rejoignez la plus grande communauté de danseurs. Découvrez des cours passionnants avec les meilleurs professeurs, du Hip-hop à l'Afro en passant par le Contemporain.
          </p>

          <div className="hero-element w-full max-w-4xl">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="hero-element mt-16 flex flex-wrap justify-center gap-4 md:gap-8">
            <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <div key={i} className={`w-12 h-12 rounded-full border-2 border-dark-950 flex items-center justify-center text-white font-bold z-${10-i} ${i===1 ? 'bg-primary-500' : i===2 ? 'bg-secondary-500' : i===3 ? 'bg-accent-500' : 'bg-blue-500'}`}>
                  {String.fromCharCode(64+i)}
                </div>
              ))}
            </div>
            <div className="flex flex-col items-start justify-center">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-sm text-white/60 font-medium">+ de 4500 élèves satisfaits</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 inset-x-0 flex flex-col items-center gap-2 animate-bounce-subtle pointer-events-none">
          <span className="text-xs text-white/40 uppercase tracking-widest pl-[0.1em]">Découvrir</span>
          <div className="w-0.5 h-12 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
        </div>
      </section>

      {/* Styles Section */}
      <section className="py-16 md:py-24 relative">
        <div className="page-container">
          <div className="text-center mb-16 gsap-reveal">
            <h2 className="section-title text-white mb-4">Explorez par style</h2>
            <p className="section-subtitle mx-auto">Trouvez le rythme qui vous correspond parmi notre large sélection de disciplines.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 gsap-stagger-grid">
            {danceStyles.map((style, index) => (
              <Link 
                key={style.id} 
                to={`/catalog?style=${style.id}`}
                className="group relative block h-40 rounded-2xl overflow-hidden glass-card gsap-stagger-item"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${style.color} opacity-40 group-hover:opacity-60 transition-opacity duration-300`}></div>
                <div className="absolute inset-0 bg-dark-950/40 group-hover:bg-transparent transition-colors duration-300"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <span className="text-4xl mb-2 transform group-hover:scale-125 transition-transform duration-300">{style.emoji}</span>
                  <span className="text-white font-medium text-center">{style.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-16 md:py-24 relative bg-white/[0.02]">
        <div className="page-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gsap-reveal">
            <div>
              <h2 className="section-title text-white mb-4">Cours populaires</h2>
              <p className="section-subtitle">Rejoignez les sessions les plus prisées du moment.</p>
            </div>
            <Link to="/catalog" className="hidden md:flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors font-medium">
              Voir tout le catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 gsap-stagger-grid">
            {featuredCourses.map((course, index) => (
              <div key={course.id} className="gsap-stagger-item">
                <CourseCard course={course} />
              </div>
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link to="/catalog" className="btn-secondary inline-flex items-center gap-2">
              Voir tout le catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="py-16 md:py-24 relative">
        <div className="page-container">
          <div className="text-center mb-16 gsap-reveal">
            <h2 className="section-title text-white mb-4">Rencontrez nos professeurs</h2>
            <p className="section-subtitle mx-auto">Des passionnés expérimentés prêts à vous transmettre leur art.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger-grid">
            {featuredTeachers.map((teacher, index) => (
              <div key={teacher.id} className="gsap-stagger-item">
                <TeacherCard teacher={teacher} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Masqué si l'utilisateur est connecté */}
      {!user && (
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-gradient opacity-20"></div>
          <div className="page-container relative z-10">
            <div className="glass-strong rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto gsap-reveal shadow-glow-secondary">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                Prêt à faire le premier pas ?
              </h2>
              <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto text-balance">
                Créez votre compte gratuitement, trouvez le cours qui vous correspond et commencez à danser dès aujourd'hui.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="btn-primary w-full sm:w-auto text-lg px-8">
                  Je m'inscris
                </Link>
                <Link to="/register?role=teacher" className="btn-secondary w-full sm:w-auto text-lg px-8">
                  Je suis professeur
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
