import bcrypt from "bcrypt";

import type { CreateUserRequest } from "../dtos/create-user.request";
import type {
  IUserRepository,
  UserRepositoryRecord,
} from "../repositories/i-user.repository";

export class CreateUserService {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(data: CreateUserRequest): Promise<UserRepositoryRecord> {
    const existingUser = await this.userRepository.findByEmail(data.email);

    if (existingUser) {
      throw new Error("Email already in use");
    }

    const password = await bcrypt.hash(data.password, 10);

    return this.userRepository.create({
      ...data,
      password,
    });
  }
}
