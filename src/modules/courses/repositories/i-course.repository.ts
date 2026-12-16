export type CreateCourseRepositoryData = {
  name: string;
  description?: string;
};

export type CourseRepositoryRecord = {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
};

export interface ICourseRepository {
  create(data: CreateCourseRepositoryData): Promise<CourseRepositoryRecord>;
}
