"use client";
import React from "react";
import TodayStudentList from "./_components/TodayStudentList";
import AttendanceHistory from "./_components/AttendanceHistory";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
const Attendance = () => {
  return (
    <div>
      <Tabs defaultValue="today" className="mt-4">
        <TabsList>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="history">
          <AttendanceHistory />
        </TabsContent>
        <TabsContent value="today">
          <TodayStudentList />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Attendance;
