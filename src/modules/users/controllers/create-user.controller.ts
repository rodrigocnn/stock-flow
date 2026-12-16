import type { Request, Response } from "express";
import * as z from "zod";
import bcrypt from "bcrypt";

import type { CreateUserRequest } from "../dtos/create-user.request";
import type { CreateUserService } from "../services/create-user.service";

const UserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  type: z.enum(["STUDENT", "TEACHER", "ADMIN"]),
});

export class CreateUserController {
  constructor(private readonly createUserService: CreateUserService) {}

  async createUser(req: Request, res: Response) {
    const result = UserSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ message: "Invalid user data" });
    }

    try {
      const saltRounds = 10;
      const hash: string = await bcrypt.hash(result.data.password, saltRounds);
      const payload: CreateUserRequest = { ...result.data, password: hash };
      const user = await this.createUserService.execute(payload);

      return res.status(201).json({
        message: "User created successfully",
        user,
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Email already in use") {
        return res.status(409).json({ message: error.message });
      }

      return res.status(500).json({ message: "Internal server error" });
    }
  }
}
