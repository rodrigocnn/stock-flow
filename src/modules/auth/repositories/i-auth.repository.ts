export type SaveRefreshTokenData = {
  tokenHash: string;
  userId: string;
  expiresAt: Date;
};

export type RefreshTokenRepositoryRecord = {
  id: string;
  tokenHash: string;
  userId: string;
  createdAt: Date;
  expiresAt: Date;
  revokedAt: Date | null;
};

export interface IAuthRepository {
  saveRefreshToken(data: SaveRefreshTokenData): Promise<void>;
  findRefreshToken(
    tokenHash: string,
  ): Promise<RefreshTokenRepositoryRecord | null>;
  revokeRefreshToken(tokenHash: string, userId: string): Promise<boolean>;
  rotateRefreshToken(
    currentTokenHash: string,
    nextToken: SaveRefreshTokenData,
  ): Promise<boolean>;
}
