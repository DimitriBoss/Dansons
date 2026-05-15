import express from "express";
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from "./courses.controller";
import { validate } from "../../middleware/validate.middleware";
import { createCourseSchema } from "./courses.validation";
import { roleMiddleware } from "../../middleware/role.middleware";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware(["PROFESSOR", "CLIENT", "ADMIN"]),
  getAllCourses,
);

router.get(
  "/course/:id",
  authMiddleware,
  roleMiddleware(["PROFESSOR", "CLIENT", "ADMIN"]),
  getCourseById,
);

router.post(
  "/create",
  validate(createCourseSchema),
  authMiddleware,
  roleMiddleware(["PROFESSOR", "ADMIN"]),
  createCourse,
);

router.put(
  "/course/:id",
  authMiddleware,
  roleMiddleware(["PROFESSOR", "ADMIN"]),
  updateCourse,
);

router.delete(
  "/course/:id",
  authMiddleware,
  roleMiddleware(["PROFESSOR", "ADMIN"]),
  deleteCourse,
);

export default router;
