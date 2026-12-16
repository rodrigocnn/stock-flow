import { sign, verify } from "jsonwebtoken";

import type { LoginResponse } from "../dtos/login.response";
import type { IAuthRepository } from "../repositories/i-auth.repository";
import type { UserRole } from "../../shared/types/user-role";

export class RefreshTokenService {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(currentRefreshToken: string): Promise<LoginResponse> {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    let payload;
    try {
      payload = verify(currentRefreshToken, secret);
    } catch {
      throw new Error("Invalid refresh token");
    }

    if (typeof payload === "string" || !payload.sub) {
      throw new Error("Invalid refresh token");
    }

    const roles: UserRole[] = ["STUDENT", "TEACHER", "ADMIN"];
    if (!roles.includes(payload.role as UserRole)) {
      throw new Error("Invalid refresh token");
    }

    const storedToken =
      await this.authRepository.findRefreshToken(currentRefreshToken);

    if (
      !storedToken ||
      storedToken.revokedAt ||
      storedToken.expiresAt <= new Date() ||
      storedToken.userId !== payload.sub
    ) {
      throw new Error("Invalid refresh token");
    }

    const accessToken = sign({ role: payload.role }, secret, {
      subject: storedToken.userId,
      expiresIn: "15m",
    });

    const nextRefreshToken = sign({ role: payload.role }, secret, {
      subject: storedToken.userId,
      expiresIn: "7d",
    });

    const rotated = await this.authRepository.rotateRefreshToken(
      currentRefreshToken,
      {
        tokenHash: nextRefreshToken,
        userId: storedToken.userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    );

    if (!rotated) {
      throw new Error("Invalid refresh token");
    }

    return {
      accessToken,
      refreshToken: nextRefreshToken,
    };
  }
}
