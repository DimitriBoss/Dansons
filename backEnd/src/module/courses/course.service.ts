import { prisma } from "../../config/prisma";

export const coursesCreationService = async (courseData: any) => {
  const {
    title,
    description,
    danceStyle,
    level,
    date,
    duration,
    maxStudents,
    professorId,
  } = courseData;

  const startTime = new Date(date);

  const endTime = new Date(startTime);
  endTime.setMinutes(endTime.getMinutes() + duration);

  //on verifie que le professeur existe

  const existingProfessor = await prisma.user.findUnique({
    where: { id: professorId },
  });

  if (!existingProfessor) {
    throw new Error("Le professeur spécifié n'existe pas");
  }

  //on verifie que le professeur n'a pas déjà un cours à cette date et heure ou si les heures de cours se chevauchent avec un autre cours du même professeur
  const existingCourseAtSameDate = await prisma.course.findFirst({
    where: {
      professorId,
      startTime: {
        lt: endTime,
      },
      endTime: {
        gt: startTime,
      },
    },
  });

  if (existingCourseAtSameDate) {
    throw new Error("Le professeur a déjà un cours à cette date et heure");
  }

  // seul le professeur peut creer son cours
  if (existingProfessor.role !== "PROFESSOR") {
    throw new Error("Seul un professeur peut créer un cours");
  }

  //on verifie que la date du cours n'est pas dans le passé
  const currentDate = new Date();
  if (startTime < currentDate) {
    throw new Error("La date du cours ne peut pas être dans le passé");
  }

  //on verifie si le nombre maximum d'étudiants est supérieur à 0
  if (maxStudents <= 0) {
    throw new Error("Le nombre maximum d'étudiants doit être supérieur à 0");
  }

  //on crée le cours dans la base de données
  const newCourse = await prisma.course.create({
    data: {
      title,
      description,
      danceStyle,
      level,
      duration,
      maxStudents,
      professorId,
      startTime,
      endTime,
    },
  });

  return newCourse;
};

export const getAllCoursesService = async () => {
  //on récupère tous les cours de la base de données
  const courses = await prisma.course.findMany({
    select: {
      id: true,
      title: true,
      description: true,
      danceStyle: true,
    },
  });
  return courses;
};

export const getCourseByIdService = async (courseId: string) => {
  //on récupère le cours correspondant à l'id fourni
  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });
  return course;
};

export const updateCourseService = async (
  courseId: string,
  courseData: any,
) => {
  //on récupère le cours correspondant à l'id fourni
  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });

  if (!course) {
    throw new Error("Le cours spécifié n'existe pas");
  }

  //on verifie que la date du cours n'est pas dans le passé
  const currentDate = new Date();
  if (courseData.date < currentDate) {
    throw new Error("La date du cours ne peut pas être dans le passé");
  }

  //on verifie que le nombre maximum d'étudiants est supérieur à 0
  if (courseData.maxStudents <= 0) {
    throw new Error("Le nombre maximum d'étudiants doit être supérieur à 0");
  }

  //on verifie que le professeur existe

  const existingProfessor = await prisma.user.findUnique({
    where: { id: courseData.professorId },
  });

  if (!existingProfessor) {
    throw new Error("Le professeur spécifié n'existe pas");
  }

  // seul le professeur peut modifier son cours
  if (existingProfessor.role !== "PROFESSOR") {
    throw new Error("Seul un professeur peut modifier un cours");
  }

  //on verifie que le professeur n'a pas déjà un cours à cette date et heure ou si les heures de cours se chevauchent avec un autre cours du même professeur
  const existingCourseAtSameDate = await prisma.course.findFirst({
    where: {
      professorId: courseData.professorId,
      startTime: {
        lt: courseData.endTime,
      },
      endTime: {
        gt: courseData.startTime,
      },
    },
  });

  if (existingCourseAtSameDate) {
    throw new Error("Le professeur a déjà un cours à cette date et heure");
  }

  //on met à jour les données du cours
  const updatedCourseData = {
    title: courseData.title,
    description: courseData.description,
    danceStyle: courseData.danceStyle,
    level: courseData.level,
    duration: courseData.duration,
    maxStudents: courseData.maxStudents,
    professorId: courseData.professorId,
    startTime: courseData.startTime,
    endTime: courseData.endTime,
  };

  //on met à jour le cours dans la base de données
  const updatedCourse = await prisma.course.update({
    where: { id: courseId },
    data: updatedCourseData,
  });

  return updatedCourse;
};

export const deleteCourseService = async (courseId: string) => {
  //on récupère le cours correspondant à l'id fourni
  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });
  if (!course) {
    throw new Error("Le cours spécifié n'existe pas");
  }

  //on supprime le cours de la base de données
  const deletedCourse = await prisma.course.delete({
    where: { id: courseId },
  });

  return deletedCourse;
};
