import { db } from "@/lib/db";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/trpc";
import { any, number, z } from "zod";
import bcrypt from "bcrypt";
import { TRPCError } from "@trpc/server";

export const teacherRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        email: z.string().email({
          message: "Invalid email address.",
        }),
        password: z.string().min(6, "Password must be at least 6 characters"),
        name: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const hashedPassword = await bcrypt.hash(input.password, 10);
      const newUser = await db.teacher.create({
        data: {
          email: input.email,
          password: hashedPassword,
          name: input.name,
        },
      });
      return { message: "New teacher created", user: newUser.id };
    }),
});
