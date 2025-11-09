import { db } from "@/lib/db";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/trpc";
import { z } from "zod";

export const studentRouter = createTRPCRouter({
  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        image_url: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const student = await db.student.create({
        data: {
          name: input.name,
          teacher_id: ctx.session.user.id,
          image_url: input.image_url,
        },
      });
      return student;
    }),
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const students = await db.student.findMany({
      where: {
        teacher_id: ctx.session.user.id,
      },
    });
    return students;
  }),
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const student = await db.student.findUnique({
        where: { id: Number(input.id), teacher_id: ctx.session.user.id },
      });
      if (!student) {
        throw new Error("Student not found or you're not authorized");
      }
      await db.student.delete({
        where: { id: input.id },
      });
    }),
});
