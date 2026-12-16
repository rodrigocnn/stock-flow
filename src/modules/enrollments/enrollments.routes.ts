import { Router } from "express";

import { CreateEnrollmentController } from "./controllers/create-enrollment.controller";
import { PrismaEnrollmentRepository } from "./repositories/prisma-enrollment.repository";
import { CreateEnrollmentService } from "./services/create-enrollment.service";
import { authMiddleware } from "../shared/middlewares/authMiddleware";
import { authorize } from "../shared/middlewares/authorize";

const enrollmentRepository = new PrismaEnrollmentRepository();
const createEnrollmentService = new CreateEnrollmentService(
  enrollmentRepository,
);
const createEnrollmentController = new CreateEnrollmentController(
  createEnrollmentService,
);

export const enrollmentsRoutes = Router();

enrollmentsRoutes.post(
  "/enrollments",
  authMiddleware,
  authorize("ADMIN"),
  (req, res) => createEnrollmentController.createEnrollment(req, res),
);
