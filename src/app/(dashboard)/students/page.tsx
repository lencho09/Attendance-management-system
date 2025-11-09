import React from "react";
import StudentsList from "./_components/StudentsList";
import AddStudentDrawer from "./_components/AddStudentDrawer";
import { ContentSection } from "@/components/shells/ContentSection";

const Students = () => {
  return (
    <div className="">
      <ContentSection
        title="My students"
        description="View, add, update my students"
        href="/students"
        linkText="View all students"
        className="pt-8 md:pt-10 lg:pt-12"
      >
        <StudentsList />
      </ContentSection>
    </div>
  );
};

export default Students;
