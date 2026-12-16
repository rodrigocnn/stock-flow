import { PrismaClient } from "../../../generated/prisma/client";
import type {
  EnrollmentRepositoryRecord,
  IEnrollmentRepository,
} from "./i-enrollment.repository";

export class PrismaEnrollmentRepository implements IEnrollmentRepository {
  private readonly prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async userExists(userId: string): Promise<boolean> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    return user !== null;
  }

  async courseExists(courseId: string): Promise<boolean> {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true },
    });

    return course !== null;
  }

  async findByUserAndCourse(
    userId: string,
    courseId: string,
  ): Promise<EnrollmentRepositoryRecord | null> {
    return this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: {
        id: true,
        userId: true,
        courseId: true,
        createdAt: true,
        status: true,
      },
    });
  }

  async create(
    userId: string,
    courseId: string,
  ): Promise<EnrollmentRepositoryRecord> {
    return this.prisma.enrollment.create({
      data: { userId, courseId },
      select: {
        id: true,
        userId: true,
        courseId: true,
        createdAt: true,
        status: true,
      },
    });
  }
}
