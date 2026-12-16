import type { Request, Response } from "express";
import * as z from "zod";

import type { CreateEnrollmentRequest } from "../dtos/create-enrollment.request";
import type { CreateEnrollmentService } from "../services/create-enrollment.service";

const EnrollmentSchema = z.object({
  userId: z.string().uuid(),
  courseId: z.string().uuid(),
});

export class CreateEnrollmentController {
  constructor(
    private readonly createEnrollmentService: CreateEnrollmentService,
  ) {}

  async createEnrollment(req: Request, res: Response) {
    const result = EnrollmentSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ message: "Invalid enrollment data" });
    }

    try {
      const payload: CreateEnrollmentRequest = result.data;
      const enrollment = await this.createEnrollmentService.execute(payload);

      return res.status(201).json({
        message: "Enrollment created successfully",
        enrollment,
      });
    } catch (error) {
      if (error instanceof Error && error.message === "Course not found") {
        return res.status(404).json({ message: error.message });
      }

      if (error instanceof Error && error.message === "User not found") {
        return res.status(404).json({ message: error.message });
      }

      if (
        error instanceof Error &&
        error.message === "User already enrolled in this course"
      ) {
        return res.status(409).json({ message: error.message });
      }

      return res.status(500).json({ message: "Internal server error" });
    }
  }
}
