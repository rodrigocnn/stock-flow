import { PrismaClient } from "../../../generated/prisma/client";
import type {
  IAuthRepository,
  RefreshTokenRepositoryRecord,
  SaveRefreshTokenData,
} from "./i-auth.repository";

export class PrismaAuthRepository implements IAuthRepository {
  private readonly prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async saveRefreshToken(data: SaveRefreshTokenData): Promise<void> {
    await this.prisma.refreshToken.create({
      data,
    });
  }

  async findRefreshToken(
    tokenHash: string,
  ): Promise<RefreshTokenRepositoryRecord | null> {
    return this.prisma.refreshToken.findUnique({
      where: { tokenHash },
    });
  }

  async rotateRefreshToken(
    currentTokenHash: string,
    nextToken: SaveRefreshTokenData,
  ): Promise<boolean> {
    const now = new Date();

    return this.prisma.$transaction(async (transaction) => {
      const revokedToken = await transaction.refreshToken.updateMany({
        where: {
          tokenHash: currentTokenHash,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: { revokedAt: now },
      });

      if (revokedToken.count === 0) {
        return false;
      }

      await transaction.refreshToken.create({ data: nextToken });
      return true;
    });
  }
}
