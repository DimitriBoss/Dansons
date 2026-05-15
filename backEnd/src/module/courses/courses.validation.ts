import * as z from "zod";

export const createCourseSchema = z.object({
  title: z
    .string()
    .min(1, "Le titre est requis")
    .transform((str) => str.trim()),
  description: z
    .string()
    .max(200, "La description doit faire moins de 200 caractères")
    .optional()
    .transform((str) => str?.trim()),
  danceStyle: z
    .string()
    .min(2, "Le style de danse est requis")
    .transform((str) => str.trim()),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  date: z.coerce.date(),
  duration: z.number().int().positive("La durée doit être un nombre positif"),
  maxStudents: z
    .number()
    .int()
    .positive("Le nombre maximum d'étudiants doit être un nombre positif"),
  professorId: z.uuid("L'ID du professeur doit être un UUID valide").optional(),
});

export type CreateCourseType = z.infer<typeof createCourseSchema>;
