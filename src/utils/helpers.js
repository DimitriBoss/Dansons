export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatTime(timeStr) {
  return timeStr.replace(':', 'h');
}

export function formatPrice(price) {
  return `${price} XOF`;
}

export function getRelativeDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = date - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return 'Demain';
  if (diffDays < 7) return `Dans ${diffDays} jours`;
  return formatDate(dateStr);
}

export function getStarArray(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return { full, half, empty };
}

export function getTeacherById(teachers, id) {
  return teachers.find(t => t.id === id);
}

export function getCoursesByTeacher(courses, teacherId) {
  return courses.filter(c => c.teacherId === teacherId);
}

export function getCoursesByStyle(courses, style) {
  return courses.filter(c => c.style === style);
}

export function filterCourses(courses, { style, level, search, priceRange }) {
  return courses.filter(c => {
    if (style && style !== 'all' && c.style !== style) return false;
    if (level && level !== 'all' && c.level !== level) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!c.title.toLowerCase().includes(q) && !c.shortDescription.toLowerCase().includes(q)) return false;
    }
    if (priceRange) {
      if (c.price < priceRange[0] || c.price > priceRange[1]) return false;
    }
    return true;
  });
}

export function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
