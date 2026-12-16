import type { Request, Response } from "express";
import * as z from "zod";

import { RefreshTokenService } from "../services/refresh-token.service";

const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});

export class RefreshTokenController {
  constructor(private readonly refreshTokenService: RefreshTokenService) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const result = RefreshTokenSchema.safeParse(request.body);

    if (!result.success) {
      return response
        .status(400)
        .json({ message: "Invalid refresh token data" });
    }

    try {
      const tokens = await this.refreshTokenService.execute(
        result.data.refreshToken,
      );

      return response.status(200).json({
        message: "Token refreshed successfully",
        token: tokens,
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Invalid refresh token") {
        return response.status(401).json({ message: error.message });
      }

      console.error("Refresh token error:", error);
      return response.status(500).json({ message: "Internal server error" });
    }
  }
}
