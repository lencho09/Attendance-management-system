"use client";
import { clientApi } from "@/app/_trpc/react";
import { PlaceholderImage } from "@/components/PlaceHolderImage";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const StudentsList = () => {
  const utils = clientApi.useUtils();
  const { data: students } = clientApi.student.getAll.useQuery();
  const [isDeleting, setIsDeleting] = useState<any>(null);
  const deleteStudent = clientApi.student.delete.useMutation({
    onSuccess: () => {
      toast({
        title: "Student Deleted",
        duration: 1000,
      });
      setIsDeleting(null);
      utils.student.getAll.invalidate();
    },
  });
  return (
    <>
      {(students || []).map((student) => (
        <Card className={cn("size-full overflow-hidden rounded-sm")}>
          <div>
            <CardHeader className="border-b p-0">
              <AspectRatio ratio={4 / 3}>
                {student.image_url ? (
                  <Image
                    src={
                      student.image_url ?? "/images/product-placeholder.webp"
                    }
                    alt={student.name}
                    className="object-cover"
                    sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, (min-width: 475px) 50vw, 100vw"
                    fill
                    loading="lazy"
                  />
                ) : (
                  <PlaceholderImage className="rounded-none" asChild />
                )}
              </AspectRatio>
            </CardHeader>
            <span className="sr-only">{student.name}</span>
          </div>
          <div>
            <CardContent className="space-y-1.5 p-4">
              <CardTitle className="line-clamp-1">{student.name}</CardTitle>
            </CardContent>
          </div>
          <CardFooter className="p-4 pt-1">
            <Button
              className="w-full border-red-800"
              variant="outline"
              onClick={async () => {
                setIsDeleting(student.id);
                deleteStudent.mutate({
                  id: student.id,
                });
              }}
            >
              {isDeleting == student.id && (
                <Loader2 className="mr-1 h-4 w-4 animate-spin" />
              )}
              Delete
            </Button>
          </CardFooter>
        </Card>
      ))}
    </>
  );
};

export default StudentsList;
