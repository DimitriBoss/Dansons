import type { Request, Response } from "express";
import {
  coursesCreationService,
  deleteCourseService,
  getAllCoursesService,
  getCourseByIdService,
  updateCourseService,
} from "./course.service";

export const createCourse = async (req: Request, res: Response) => {
  try {
    let professorId: string;
    const courseData = req.body;

    //cours creer par l'admin
    if (req.user.role === "ADMIN") {
      // l'admin doit envoyer professorId
      professorId = req.body.professorId;
      if (!professorId) {
        return res.status(400).json({
          message: "L'admin doit fournir l'id du professeur",
        });
      }
    } else {
      professorId = req.user.userId; // Récupérer l'ID du professeur à partir de la requête authentifiée
    }

    // appeler le service de création de cours avec les données reçues
    const newCourse = await coursesCreationService({
      ...courseData,
      professorId,
    });
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const getAllCourses = async (req: Request, res: Response) => {
  try {
    const courses = await getAllCoursesService();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getCourseById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "ID invalide" });
    }
    const course = await getCourseByIdService(id);
    if (!course) {
      return res.status(404).json({ message: "Cours non trouvé" });
    }
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "ID invalide" });
    }
    const courseData = req.body;
    const updatedCourse = await updateCourseService(id, courseData);
    res.status(200).json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || Array.isArray(id)) {
      return res.status(400).json({ message: "ID invalide" });
    }
    await deleteCourseService(id);
    res.status(200).json({ message: "Cours supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
