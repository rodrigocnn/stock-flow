import { PrismaClient } from "../../../generated/prisma/client";
import type {
  CreateCourseRepositoryData,
  CourseRepositoryRecord,
  ICourseRepository,
} from "./i-course.repository";

export class PrismaCourseRepository implements ICourseRepository {
  private readonly prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async create(
    data: CreateCourseRepositoryData,
  ): Promise<CourseRepositoryRecord> {
    return this.prisma.course.create({
      data,
      select: {
        id: true,
        name: true,
        description: true,
        createdAt: true,
      },
    });
  }
}
