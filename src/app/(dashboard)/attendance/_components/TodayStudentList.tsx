"use client";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { clientApi } from "@/app/_trpc/react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/use-toast";
import { AttendanceStatus } from "@prisma/client";
import { Loader2 } from "lucide-react";
const TodayStudentList = () => {
  const utils = clientApi.useUtils();
  const { data: attendance } = clientApi.attendance.getToday.useQuery();
  const [isAdmitting, setIsAdmitting] = useState<boolean>(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const updateAttendance = clientApi.attendance.create.useMutation({
    onSuccess: () => {
      utils.attendance.getToday.invalidate();
      utils.attendance.getHistory.invalidate();
      setIsAdmitting(false);
    },
  });
  const handleAttendance = (
    studentId: number,
    status: "present" | "absent"
  ) => {
    setUpdatingId(studentId);
    setIsAdmitting(true);
    updateAttendance.mutate({ student_id: studentId, status });
  };
  console.log(attendance);

  return (
    <div className="mt-4 lg:mt-8">
      <div>
        <ScrollArea className="h-[82vh] md:h-[80vh] mt-2 border space-y-4 rounded-md p-4">
          {attendance?.map((student) => (
            <div
              key={student.id}
              className="w-full border-b py-2 flex justify-between items-center gap-2"
            >
              <h1 className="text-sm">{student.name.toUpperCase()}</h1>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  disabled={updatingId === student.id && isAdmitting}
                  onClick={() => handleAttendance(student.id, "present")}
                  className={`${
                    student.status === "PRESENT" ? "bg-green-500" : ""
                  }`}
                >
                  {isAdmitting && updatingId === student.id ? (
                    <Loader2 className="w-4 h-4 mr-2" />
                  ) : (
                    ""
                  )}
                  P
                </Button>
                <Button
                  variant="outline"
                  disabled={updatingId === student.id && isAdmitting}
                  onClick={() => handleAttendance(student.id, "absent")}
                  className={`${
                    student.status === "ABSENT" ? "bg-red-500" : ""
                  }`}
                >
                  {isAdmitting && updatingId === student.id ? (
                    <Loader2 className="w-4 h-4 mr-2" />
                  ) : (
                    ""
                  )}
                  A
                </Button>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>
    </div>
  );
};

export default TodayStudentList;
