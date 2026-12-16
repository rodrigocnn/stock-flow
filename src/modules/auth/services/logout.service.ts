import { verify } from "jsonwebtoken";

import type { IAuthRepository } from "../repositories/i-auth.repository";

export class LogoutService {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(currentRefreshToken: string): Promise<void> {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const userId = this.getUserIdFromRefreshToken(currentRefreshToken, secret);

    const revoked = await this.authRepository.revokeRefreshToken(
      currentRefreshToken,
      userId,
    );

    if (!revoked) {
      throw new Error("Invalid refresh token");
    }
  }

  private getUserIdFromRefreshToken(
    refreshToken: string,
    secret: string,
  ): string {
    let payload;
    try {
      payload = verify(refreshToken, secret);
    } catch {
      throw new Error("Invalid refresh token");
    }

    if (
      typeof payload === "string" ||
      typeof payload.sub !== "string" ||
      payload.sub.length === 0
    ) {
      throw new Error("Invalid refresh token");
    }

    return payload.sub;
  }
}
