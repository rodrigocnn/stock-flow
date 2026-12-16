import { Router } from "express";

import { CreateCourseController } from "./controllers/create-course.controller";
import { PrismaCourseRepository } from "./repositories/prisma-course.repository";
import { CreateCourseService } from "./services/create-course.service";
import { authMiddleware } from "../shared/middlewares/authMiddleware";
import { authorize } from "../shared/middlewares/authorize";

const courseRepository = new PrismaCourseRepository();
const createCourseService = new CreateCourseService(courseRepository);
const createCourseController = new CreateCourseController(createCourseService);

export const coursesRoutes = Router();

coursesRoutes.post("/courses", authMiddleware, authorize("ADMIN"), (req, res) =>
  createCourseController.createCourse(req, res),
);
