export const danceStyles = [
  { id: 'afro', name: 'Afro', emoji: '🌍', color: 'from-amber-500 to-orange-600', description: 'Mouvements vibrants inspirés des danses africaines traditionnelles et modernes.' },
  { id: 'hiphop', name: 'Hip-Hop', emoji: '🔥', color: 'from-red-500 to-pink-600', description: 'Énergie urbaine avec du breaking, popping, locking et freestyle.' },
  { id: 'contemporain', name: 'Contemporain', emoji: '🌊', color: 'from-blue-500 to-cyan-500', description: 'Expression artistique libre mêlant technique classique et modernité.' },
  { id: 'salsa', name: 'Salsa', emoji: '💃', color: 'from-rose-500 to-red-500', description: 'Danse latine passionnée, en couple ou en solo.' },
  { id: 'kizomba', name: 'Kizomba', emoji: '❤️', color: 'from-purple-500 to-pink-500', description: 'Danse sensuelle d\'origine angolaise, douce et connectée.' },
  { id: 'dancehall', name: 'Dancehall', emoji: '🇯🇲', color: 'from-green-500 to-yellow-500', description: 'Énergie jamaïcaine avec des mouvements explosifs et festifs.' },
];

export const levels = [
  { id: 'debutant', name: 'Débutant', icon: '🌱' },
  { id: 'intermediaire', name: 'Intermédiaire', icon: '🌿' },
  { id: 'avance', name: 'Avancé', icon: '🌳' },
  { id: 'tous', name: 'Tous niveaux', icon: '✨' },
];

export const teachers = [
  {
    id: 1, name: 'Aminata Diallo', avatar: null,
    initials: 'AD', specialty: ['afro', 'dancehall'], bio: 'Originaire de Dakar, Aminata enseigne la danse afro depuis 12 ans. Formée au Ballet National du Sénégal, elle allie tradition et modernité dans ses cours.',
    rating: 4.9, reviewCount: 187, studentCount: 1240, courseCount: 8,
    location: 'Cotonou', experience: '12 ans', certifications: ['Diplôme d\'État de professeur de danse', 'Formation Afro-Fusion NYC'],
    socialMedia: { instagram: '@aminata.danse', youtube: 'AminataDanse' },
    bgGradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 2, name: 'Kévin Mbappé', avatar: null,
    initials: 'KM', specialty: ['hiphop'], bio: 'Champion de France de Hip-hop 2022, Kévin forme la nouvelle génération de danseurs urbains. Son style unique mélange breakdance et popping.',
    rating: 4.8, reviewCount: 156, studentCount: 980, courseCount: 6,
    location: 'Abomey-Calavi', experience: '10 ans', certifications: ['Brevet Professionnel JEPS Danse Hip-hop', 'Red Bull BC One Camp Alumni'],
    socialMedia: { instagram: '@kevin.hiphop', youtube: 'KevinDance' },
    bgGradient: 'from-red-500 to-pink-600',
  },
  {
    id: 3, name: 'Clara Fontaine', avatar: null,
    initials: 'CF', specialty: ['contemporain'], bio: 'Ancienne danseuse de l\'Opéra de Lyon, Clara explore les frontières entre classique et contemporain. Ses cours allient technique rigoureuse et expression libre.',
    rating: 4.9, reviewCount: 203, studentCount: 1560, courseCount: 10,
    location: 'Porto-Novo', experience: '15 ans', certifications: ['Diplôme d\'État Contemporain', 'Formation Pina Bausch Wuppertal'],
    socialMedia: { instagram: '@clara.danse', youtube: 'ClaraFontaine' },
    bgGradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 4, name: 'Marco Silva', avatar: null,
    initials: 'MS', specialty: ['salsa', 'kizomba'], bio: 'Né à Lisbonne, Marco est un ambassadeur de la Kizomba en Europe. Il enseigne avec douceur et passion depuis 8 ans.',
    rating: 4.7, reviewCount: 134, studentCount: 870, courseCount: 5,
    location: 'Ouidah', experience: '8 ans', certifications: ['Instructeur certifié Kizomba', 'Salsa On2 Certified'],
    socialMedia: { instagram: '@marco.kizomba', youtube: 'MarcoSilva' },
    bgGradient: 'from-purple-500 to-pink-500',
  },
];

export const courses = [
  {
    id: 1, title: 'Afro Dance Fusion', teacherId: 1, style: 'afro', level: 'tous',
    price: 15000, duration: 90, maxStudents: 20, enrolledStudents: 16,
    description: 'Un cours dynamique qui fusionne les danses traditionnelles africaines avec des influences contemporaines. Vous apprendrez des chorégraphies originales sur des rythmes afrobeat, coupé-décalé et ndombolo.',
    shortDescription: 'Fusion de danses africaines traditionnelles et modernes sur des rythmes afrobeat.',
    schedule: [
      { day: 'Lundi', time: '19:00', endTime: '20:30' },
      { day: 'Mercredi', time: '18:30', endTime: '20:00' },
      { day: 'Samedi', time: '10:00', endTime: '11:30' },
    ],
    rating: 4.9, reviewCount: 87, tags: ['Afrobeat', 'Coupé-décalé', 'Ndombolo'], featured: true,
    nextSession: '2026-05-17T19:00:00', location: 'Studio Dansons - Cotonou',
    benefits: ['Cardio intense', 'Coordination', 'Expression corporelle', 'Confiance en soi'],
  },
  {
    id: 2, title: 'Hip-Hop Foundations', teacherId: 2, style: 'hiphop', level: 'debutant',
    price: 10000, duration: 60, maxStudents: 25, enrolledStudents: 21,
    description: 'Apprenez les bases du Hip-hop : groove, bounce, et les fondamentaux du breaking et du popping. Un cours accessible qui pose des bases solides pour progresser.',
    shortDescription: 'Les fondamentaux du Hip-hop pour bien démarrer.',
    schedule: [
      { day: 'Mardi', time: '18:00', endTime: '19:00' },
      { day: 'Jeudi', time: '18:00', endTime: '19:00' },
    ],
    rating: 4.8, reviewCount: 64, tags: ['Breaking', 'Popping', 'Groove'], featured: true,
    nextSession: '2026-05-16T18:00:00', location: 'Studio Dansons - Abomey-Calavi',
    benefits: ['Bases solides', 'Musicalité', 'Freestyle', 'Confiance'],
  },
  {
    id: 3, title: 'Contemporain Expressif', teacherId: 3, style: 'contemporain', level: 'intermediaire',
    price: 12000, duration: 75, maxStudents: 18, enrolledStudents: 14,
    description: 'Explorez le mouvement à travers l\'improvisation guidée et la technique contemporaine. Ce cours met l\'accent sur la fluidité, le travail au sol et l\'expression émotionnelle.',
    shortDescription: 'Mouvement fluide et expression émotionnelle en danse contemporaine.',
    schedule: [
      { day: 'Lundi', time: '17:00', endTime: '18:15' },
      { day: 'Vendredi', time: '17:00', endTime: '18:15' },
    ],
    rating: 4.9, reviewCount: 92, tags: ['Improvisation', 'Floor work', 'Expression'], featured: true,
    nextSession: '2026-05-16T17:00:00', location: 'Studio Dansons - Porto-Novo',
    benefits: ['Souplesse', 'Créativité', 'Conscience corporelle', 'Lâcher-prise'],
  },
  {
    id: 4, title: 'Hip-Hop Choreo Avancé', teacherId: 2, style: 'hiphop', level: 'avance',
    price: 18000, duration: 90, maxStudents: 15, enrolledStudents: 13,
    description: 'Chorégraphies complexes sur les derniers hits. Travail de précision, musicalité avancée et énergie maximale. Réservé aux danseurs expérimentés.',
    shortDescription: 'Chorégraphies complexes pour danseurs confirmés.',
    schedule: [
      { day: 'Mardi', time: '20:00', endTime: '21:30' },
      { day: 'Samedi', time: '14:00', endTime: '15:30' },
    ],
    rating: 4.7, reviewCount: 45, tags: ['Chorégraphie', 'Musicalité', 'Performance'], featured: false,
    nextSession: '2026-05-17T20:00:00', location: 'Studio Dansons - Abomey-Calavi',
    benefits: ['Technique avancée', 'Scène', 'Artistique', 'Endurance'],
  },
  {
    id: 5, title: 'Kizomba Sensuelle', teacherId: 4, style: 'kizomba', level: 'debutant',
    price: 8000, duration: 60, maxStudents: 24, enrolledStudents: 18,
    description: 'Découvrez la Kizomba dans un cadre bienveillant. Apprenez la connexion, le guidage et les pas de base de cette danse envoûtante.',
    shortDescription: 'Initiation à la Kizomba, danse sensuelle et connectée.',
    schedule: [
      { day: 'Mercredi', time: '20:00', endTime: '21:00' },
      { day: 'Dimanche', time: '16:00', endTime: '17:00' },
    ],
    rating: 4.7, reviewCount: 58, tags: ['Connexion', 'Guidage', 'Musicalité'], featured: false,
    nextSession: '2026-05-18T20:00:00', location: 'Studio Dansons - Ouidah',
    benefits: ['Connexion', 'Écoute', 'Élégance', 'Détente'],
  },
  {
    id: 6, title: 'Afro Beats Cardio', teacherId: 1, style: 'afro', level: 'debutant',
    price: 5000, duration: 60, maxStudents: 30, enrolledStudents: 26,
    description: 'Un cours cardio fun et accessible sur les meilleurs sons afrobeats. Pas besoin d\'expérience, juste de l\'énergie et de la bonne humeur !',
    shortDescription: 'Cardio fun sur des rythmes afrobeats, accessible à tous.',
    schedule: [
      { day: 'Mardi', time: '12:30', endTime: '13:30' },
      { day: 'Jeudi', time: '12:30', endTime: '13:30' },
      { day: 'Samedi', time: '11:30', endTime: '12:30' },
    ],
    rating: 4.8, reviewCount: 112, tags: ['Cardio', 'Fun', 'Énergie'], featured: true,
    nextSession: '2026-05-16T12:30:00', location: 'Studio Dansons - Cotonou',
    benefits: ['Cardio', 'Bonne humeur', 'Perte de poids', 'Énergie'],
  },
];

export const reviews = [
  { id: 1, courseId: 1, userName: 'Sophie L.', rating: 5, date: '2026-05-10', comment: 'Aminata est incroyable ! Son énergie est contagieuse et on apprend tout en s\'amusant. Je recommande à 100% !' },
  { id: 2, courseId: 1, userName: 'Thomas R.', rating: 5, date: '2026-05-08', comment: 'Meilleur cours d\'afro que j\'ai fait. L\'ambiance est top et les chorées sont magnifiques.' },
  { id: 3, courseId: 2, userName: 'Léa M.', rating: 4, date: '2026-05-09', comment: 'Super cours pour débuter. Kévin explique bien et prend le temps avec chacun.' },
  { id: 4, courseId: 3, userName: 'Antoine P.', rating: 5, date: '2026-05-07', comment: 'Clara a un don pour transmettre l\'émotion à travers le mouvement. Ses cours sont transformateurs.' },
  { id: 5, courseId: 2, userName: 'Marie D.', rating: 5, date: '2026-05-05', comment: 'J\'avais peur de ne pas être au niveau mais Kévin met tout le monde à l\'aise. Hâte d\'y retourner !' },
  { id: 6, courseId: 6, userName: 'Julie K.', rating: 5, date: '2026-05-12', comment: 'Le meilleur moyen de faire du sport ! On ne voit pas le temps passer. Ambiance de folie !' },
  { id: 7, courseId: 3, userName: 'Lucas B.', rating: 5, date: '2026-05-11', comment: 'Un vrai voyage intérieur à chaque cours. Clara est exceptionnelle.' },
  { id: 8, courseId: 5, userName: 'Nadia F.', rating: 4, date: '2026-05-06', comment: 'Marco est très pédagogue. Parfait pour découvrir la kizomba en douceur.' },
];

export const testimonials = [
  { id: 1, name: 'Fatou Ndiaye', role: 'Élève depuis 2 ans', text: 'Dansons a changé ma vie. J\'ai trouvé une passion, une communauté et une confiance en moi que je n\'avais jamais eue.', rating: 5 },
  { id: 2, name: 'Pierre Durand', role: 'Élève depuis 6 mois', text: 'En tant que débutant total, j\'avais peur de me lancer. L\'accueil et la bienveillance des profs m\'ont tout de suite mis à l\'aise.', rating: 5 },
  { id: 3, name: 'Aïsha Ben Ali', role: 'Élève depuis 1 an', text: 'La qualité des cours est exceptionnelle. Les profs sont passionnés et cela se ressent dans chaque séance.', rating: 5 },
];

export const stats = [
  { label: 'Élèves actifs', value: '4 500+', icon: 'users' },
  { label: 'Cours par semaine', value: '120+', icon: 'calendar' },
  { label: 'Professeurs', value: '25+', icon: 'award' },
  { label: 'Note moyenne', value: '4.8/5', icon: 'star' },
];

export const bookings = [
  { id: 1, courseId: 1, date: '2026-05-17', time: '19:00', status: 'confirmed' },
  { id: 2, courseId: 3, date: '2026-05-16', time: '17:00', status: 'confirmed' },
  { id: 3, courseId: 6, date: '2026-05-16', time: '12:30', status: 'pending' },
  { id: 4, courseId: 2, date: '2026-05-10', time: '18:00', status: 'completed' },
  { id: 5, courseId: 1, date: '2026-05-08', time: '19:00', status: 'completed' },
];

export const currentUser = {
  id: 1, name: 'Dimitri Agossou', email: 'dimitri@example.com', role: 'client',
  avatar: null, initials: 'DA', memberSince: '2025-09-15',
  favorites: [1, 3, 6], completedCourses: 24, upcomingBookings: 3,
};

export const teacherStats = {
  totalRevenue: 4500000, monthlyRevenue: 850000, totalStudents: 1240,
  monthlyStudents: 87, totalCourses: 8, averageRating: 4.9,
  revenueHistory: [
    { month: 'Jan', value: 500000 }, { month: 'Fév', value: 580000 },
    { month: 'Mar', value: 650000 }, { month: 'Avr', value: 720000 },
    { month: 'Mai', value: 850000 },
  ],
};
