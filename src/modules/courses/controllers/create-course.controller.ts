import type { Request, Response } from "express";
import * as z from "zod";

import type { CreateCourseRequest } from "../dtos/create-course.request";
import type { CreateCourseService } from "../services/create-course.service";

const CourseSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(1000).optional(),
});

export class CreateCourseController {
  constructor(private readonly createCourseService: CreateCourseService) {}

  async createCourse(req: Request, res: Response) {
    const result = CourseSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ message: "Invalid course data" });
    }

    try {
      const payload: CreateCourseRequest = result.data;
      const course = await this.createCourseService.execute(payload);

      return res.status(201).json({
        message: "Course created successfully",
        course,
      });
    } catch {
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}
