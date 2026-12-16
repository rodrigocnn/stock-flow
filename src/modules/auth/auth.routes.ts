import { Router } from "express";

import { LoginController } from "./controllers/login.controller";
import { RefreshTokenController } from "./controllers/refresh-token.controller";
import { PrismaAuthRepository } from "./repositories/prisma-auth.repository";
import { LoginService } from "./services/login.service";
import { RefreshTokenService } from "./services/refresh-token.service";
import { PrismaUserRepository } from "../users/repositories/prisma-user.repository";

const userRepository = new PrismaUserRepository();
const authRepository = new PrismaAuthRepository();

const loginService = new LoginService(userRepository, authRepository);
const loginController = new LoginController(loginService);
const refreshTokenService = new RefreshTokenService(authRepository);
const refreshTokenController = new RefreshTokenController(refreshTokenService);

export const authRoutes = Router();

authRoutes.post("/login", (req, res) => loginController.login(req, res));
authRoutes.post("/refresh-token", (req, res) =>
  refreshTokenController.handle(req, res),
);
