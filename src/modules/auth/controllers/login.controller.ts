import type { Request, Response } from "express";
import * as z from "zod";

import { LoginRequest } from "../dtos/login.request";
import { LoginService } from "../services/login.service";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(100),
});

export class LoginController {
  constructor(private readonly loginService: LoginService) {}

  async login(req: Request, res: Response) {
    const result = LoginSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ message: "Invalid login data" });
    }

    try {
      const data: LoginRequest = result.data;
      const token = await this.loginService.execute(data);

      return res.status(200).json({
        message: "Login successful",
        token,
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Invalid credentials") {
        return res.status(401).json({ message: error.message });
      }

      console.log("Login error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}
