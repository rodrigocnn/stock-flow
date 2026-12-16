export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  type: "STUDENT" | "TEACHER" | "ADMIN";
}
