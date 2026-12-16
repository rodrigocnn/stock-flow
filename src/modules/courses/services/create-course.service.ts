import type { CreateCourseRequest } from "../dtos/create-course.request";
import type {
  CourseRepositoryRecord,
  ICourseRepository,
} from "../repositories/i-course.repository";

export class CreateCourseService {
  constructor(private readonly courseRepository: ICourseRepository) {}

  async execute(data: CreateCourseRequest): Promise<CourseRepositoryRecord> {
    return this.courseRepository.create(data);
  }
}
