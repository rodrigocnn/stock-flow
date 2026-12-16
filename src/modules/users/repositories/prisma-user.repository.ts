import { PrismaClient } from "../../../generated/prisma/client";
import type {
  CreateUserRepositoryData,
  IUserRepository,
  UserRepositoryRecord,
  UserWithPasswordRepositoryRecord,
} from "./i-user.repository";

export class PrismaUserRepository implements IUserRepository {
  private readonly prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async findByEmail(
    email: string,
  ): Promise<UserWithPasswordRepositoryRecord | null> {
    return this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        type: true,
        createdAt: true,
      },
    });
  }

  async create(data: CreateUserRepositoryData): Promise<UserRepositoryRecord> {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        name: true,
        email: true,
        type: true,
        createdAt: true,
      },
    });
  }
}
