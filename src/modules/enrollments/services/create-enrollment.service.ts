import type { CreateEnrollmentRequest } from "../dtos/create-enrollment.request";
import type {
  EnrollmentRepositoryRecord,
  IEnrollmentRepository,
} from "../repositories/i-enrollment.repository";

export class CreateEnrollmentService {
  constructor(private readonly enrollmentRepository: IEnrollmentRepository) {}

  async execute(
    data: CreateEnrollmentRequest,
  ): Promise<EnrollmentRepositoryRecord> {
    if (!(await this.enrollmentRepository.userExists(data.userId))) {
      throw new Error("User not found");
    }

    if (!(await this.enrollmentRepository.courseExists(data.courseId))) {
      throw new Error("Course not found");
    }

    const existingEnrollment =
      await this.enrollmentRepository.findByUserAndCourse(
        data.userId,
        data.courseId,
      );

    if (existingEnrollment) {
      throw new Error("User already enrolled in this course");
    }

    return this.enrollmentRepository.create(data.userId, data.courseId);
  }
}
