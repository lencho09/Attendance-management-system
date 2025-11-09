"use client";
import { clientApi } from "@/app/_trpc/react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import React from "react";

const AttendanceHistory = () => {
  const { data: attendanceHistory } =
    clientApi.attendance.getHistory.useQuery();

  if (!attendanceHistory) return <div>Loading...</div>;

  return (
    <div className="relative w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-background border p-2">
              Student
            </th>
            {attendanceHistory.dates.map((date) => (
              <th key={date} className="border p-2">
                {date}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {attendanceHistory.students.map((student) => (
            <tr key={student.name}>
              <td className="sticky left-0 z-10 bg-background border p-2">
                {student.name}
              </td>
              {attendanceHistory.dates.map((date) => (
                <td key={date} className="border p-2">
                  {student.attendance[date] === "present"
                    ? "P"
                    : student.attendance[date] === "absent"
                    ? "A"
                    : "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceHistory;
