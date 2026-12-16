import type { Request, Response } from "express";
import * as z from "zod";

import { LogoutService } from "../services/logout.service";

const LogoutSchema = z.object({
  refreshToken: z.string().min(1),
});

export class LogoutController {
  constructor(private readonly logoutService: LogoutService) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const result = LogoutSchema.safeParse(request.body);

    if (!result.success) {
      return response.status(400).json({ message: "Invalid logout data" });
    }

    try {
      await this.logoutService.execute(result.data.refreshToken);
      return response.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
      if (error instanceof Error && error.message === "Invalid refresh token") {
        return response.status(401).json({ message: error.message });
      }

      console.error("Logout error:", error);
      return response.status(500).json({ message: "Internal server error" });
    }
  }
}
