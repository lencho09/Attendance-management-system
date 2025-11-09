// import RegisterVehicles from "@/components/register/vehicles/RegisterVehicles";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { clientApi } from "@/app/_trpc/react";
import AddStudentForm from "./AddStudentForm";

const AddStudentDrawer = () => {
  return (
    <Sheet>
      <SheetTrigger className=" ">
        <Plus className="w-9 h-9 p-1 rounded-md bg-white text-black" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add New Student</SheetTitle>
          <SheetDescription className="mb-3">
            Register New Students
          </SheetDescription>
          <Separator />
        </SheetHeader>
        <AddStudentForm />
      </SheetContent>
    </Sheet>
  );
};

export default AddStudentDrawer;
