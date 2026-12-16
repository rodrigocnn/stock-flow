import { Router } from "express";

import { authRoutes } from "../modules/auth/auth.routes";
import { coursesRoutes } from "../modules/courses/courses.routes";
import { enrollmentsRoutes } from "../modules/enrollments/enrollments.routes";
import { usersRoutes } from "../modules/users/users.routes";

export const routes = Router();

routes.use(authRoutes);
routes.use(usersRoutes);
routes.use(coursesRoutes);
routes.use(enrollmentsRoutes);
