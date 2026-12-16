import { sign } from "jsonwebtoken";
import bcrypt from "bcrypt";

import type { LoginRequest } from "../dtos/login.request";
import type {
  IUserRepository,
  UserWithPasswordRepositoryRecord,
} from "../../users/repositories/i-user.repository";
import type { LoginResponse } from "../dtos/login.response";
import {
  type IAuthRepository,
  type SaveRefreshTokenData,
} from "../repositories/i-auth.repository";

export class LoginService {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly authRepository: IAuthRepository,
  ) {}

  async execute(data: LoginRequest): Promise<LoginResponse> {
    const user = await this.authenticateUser(data);

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const tokens = this.createTokens(user, secret);

    await this.saveRefreshToken(tokens.refreshToken, user.id);

    return tokens;
  }

  private async authenticateUser(
    data: LoginRequest,
  ): Promise<UserWithPasswordRepositoryRecord> {
    const user = await this.userRepository.findByEmail(data.email);

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const passwordMatches = await bcrypt.compare(data.password, user.password);

    if (!passwordMatches) {
      throw new Error("Invalid credentials");
    }

    return user;
  }

  private createTokens(
    user: UserWithPasswordRepositoryRecord,
    secret: string,
  ): LoginResponse {
    const claims = { role: user.type };
    const subject = user.id;

    return {
      accessToken: sign(claims, secret, { subject, expiresIn: "15m" }),
      refreshToken: sign(claims, secret, { subject, expiresIn: "7d" }),
    };
  }

  private async saveRefreshToken(
    refreshToken: string,
    userId: string,
  ): Promise<void> {
    const saveRefreshTokenData: SaveRefreshTokenData = {
      tokenHash: refreshToken,
      userId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    };

    await this.authRepository.saveRefreshToken(saveRefreshTokenData);
  }
}
