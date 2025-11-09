import { createTRPCRouter } from "../trpc";
import { attendanceRouter } from "./routers/attendance";
import { studentRouter } from "./routers/student";
import { teacherRouter } from "./routers/teacher";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  teacher: teacherRouter,
  student: studentRouter,
  attendance: attendanceRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
