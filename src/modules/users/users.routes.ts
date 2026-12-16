import { Router } from "express";

import { CreateUserController } from "./controllers/create-user.controller";
import { PrismaUserRepository } from "./repositories/prisma-user.repository";
import { CreateUserService } from "./services/create-user.service";
import { authMiddleware } from "../shared/middlewares/authMiddleware";
import { authorize } from "../shared/middlewares/authorize";

const userRepository = new PrismaUserRepository();
const createUserService = new CreateUserService(userRepository);
const createUserController = new CreateUserController(createUserService);

export const usersRoutes = Router();

usersRoutes.post("/users", authMiddleware, authorize("ADMIN"), (req, res) =>
  createUserController.createUser(req, res),
);
