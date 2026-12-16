export type EnrollmentRepositoryRecord = {
  id: string;
  userId: string;
  courseId: string;
  createdAt: Date;
  status: string;
};

export interface IEnrollmentRepository {
  userExists(userId: string): Promise<boolean>;
  courseExists(courseId: string): Promise<boolean>;
  findByUserAndCourse(
    userId: string,
    courseId: string,
  ): Promise<EnrollmentRepositoryRecord | null>;
  create(userId: string, courseId: string): Promise<EnrollmentRepositoryRecord>;
}
