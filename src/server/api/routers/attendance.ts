import { db } from "@/lib/db";
import { getDate } from "@/lib/utils";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/trpc";
import { AttendanceEntry, AttendanceStatus, Student } from "@prisma/client";
import { z } from "zod";

export const attendanceRouter = createTRPCRouter({
  getToday: protectedProcedure.query(async ({ ctx }) => {
    const { today, startOfDay, endOfDay } = getDate();
    const myStudents = await db.student.findMany({
      where: {
        teacher_id: ctx.session.user.id,
      },
    });
    const studentIds = myStudents.map((student) => student.id);
    const attendance = await db.attendanceEntry.findMany({
      where: {
        student_id: {
          in: studentIds,
        },
        created_at: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    const organizedAttendance = myStudents.map((student) => {
      const studentAttendance = attendance.find(
        (entry) => entry.student_id === student.id
      );
      return {
        name: student.name,
        id: student.id,
        status: studentAttendance?.status || "PENDING",
      };
    });

    return organizedAttendance;
  }),
  create: protectedProcedure
    .input(
      z.object({
        student_id: z.number(),
        status: z.enum(["present", "absent"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { today, startOfDay, endOfDay } = getDate();
      const existingAttendance = await db.attendanceEntry.findFirst({
        where: {
          student_id: input.student_id,
          created_at: {
            gte: startOfDay,
            lte: endOfDay,
          },
        },
      });
      console.log(existingAttendance, input.status);

      if (existingAttendance) {
        await db.attendanceEntry.update({
          where: {
            id: existingAttendance.id,
          },
          data: {
            status:
              input.status === "present"
                ? AttendanceStatus.PRESENT
                : AttendanceStatus.ABSENT,
          },
        });
      } else {
        const attendance = await db.attendanceEntry.create({
          data: {
            student_id: input.student_id,
            status:
              input.status === "present"
                ? AttendanceStatus.PRESENT
                : AttendanceStatus.ABSENT,
          },
        });
        return attendance;
      }
    }),
  getHistory: protectedProcedure.query(async ({ ctx }) => {
    const { today } = getDate();
    const oneWeekAgo = new Date(today);
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const attendanceHistory = await db.attendanceEntry.findMany({
      where: {
        student: {
          teacher_id: ctx.session.user.id,
        },
        created_at: {
          gte: oneWeekAgo,
          lte: today,
        },
      },
      select: {
        student_id: true,
        status: true,
        created_at: true,
        student: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        created_at: "asc",
      },
    });

    const groupedAttendance = attendanceHistory.reduce((acc, entry) => {
      if (!acc[entry.student_id]) {
        acc[entry.student_id] = {
          student_id: entry.student_id.toString(),
          name: entry.student.name,
          attendance: {},
        };
      }
      const dateString = entry.created_at.toISOString().split("T")[0];
      acc[entry.student_id].attendance[dateString] = entry.status.toLowerCase();
      return acc;
    }, {} as Record<number, { student_id: string; name: string; attendance: Record<string, string> }>);

    const allDates = [];
    for (let d = new Date(oneWeekAgo); d <= today; d.setDate(d.getDate() + 1)) {
      allDates.push(d.toISOString().split("T")[0]);
    }

    return {
      students: Object.values(groupedAttendance),
      dates: allDates,
    };
  }),
});
