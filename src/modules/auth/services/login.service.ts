import { sign } from "jsonwebtoken";
import bcrypt from "bcrypt";

import type { LoginRequest } from "../dtos/login.request";
import type { IUserRepository } from "../../users/repositories/i-user.repository";
import { LoginResponse } from "../dtos/login.response";
import {
  IAuthRepository,
  SaveRefreshTokenData,
} from "../repositories/i-auth.repository";

export class LoginService {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly authRepository: IAuthRepository,
  ) {}

  async execute(data: LoginRequest): Promise<LoginResponse> {
    const userExist = await this.userRepository.findByEmail(data.email);

    if (!userExist) {
      throw new Error("Invalid credentials");
    }

    const passwordMatch = await bcrypt.compare(
      data.password,
      userExist.password,
    );

    if (!passwordMatch) {
      throw new Error("Invalid credentials");
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const accessToken = sign({ role: userExist.type }, secret, {
      subject: userExist.id,
      expiresIn: "15m",
    });

    const refreshToken = sign({ role: userExist.type }, secret, {
      subject: userExist.id,
      expiresIn: "7d",
    });

    await this.saveRefreshToken(refreshToken, userExist.id);

    return {
      accessToken,
      refreshToken,
    };
  }

  private async saveRefreshToken(
    refreshToken: string,
    userId: string,
  ): Promise<void> {
    const saveRefreshTokenData: SaveRefreshTokenData = {
      tokenHash: refreshToken,
      userId: userId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    };

    await this.authRepository.saveRefreshToken(saveRefreshTokenData);
  }
}
