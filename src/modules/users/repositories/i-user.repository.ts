export type CreateUserRepositoryData = {
  name: string;
  email: string;
  password: string;
  type: "STUDENT" | "TEACHER" | "ADMIN";
};

export type UserRepositoryRecord = {
  id: string;
  name: string;
  email: string;
  type: "STUDENT" | "TEACHER" | "ADMIN";
  createdAt: Date;
};

export type UserWithPasswordRepositoryRecord = UserRepositoryRecord & {
  password: string;
};

export interface IUserRepository {
  findByEmail(email: string): Promise<UserWithPasswordRepositoryRecord | null>;
  create(data: CreateUserRepositoryData): Promise<UserRepositoryRecord>;
}
