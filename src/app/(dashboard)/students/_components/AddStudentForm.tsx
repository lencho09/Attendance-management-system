"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clientApi } from "@/app/_trpc/react";
import { serverApi } from "@/app/_trpc/server";
import { toast } from "@/components/ui/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { UploadButton } from "@/lib/uploadthing";
import Image from "next/image";

const formSchema = z.object({
  name: z.string().min(1, {
    message: "Name is required.",
  }),
});

const AddStudentForm = () => {
  const utils = clientApi.useUtils();
  const createStudent = clientApi.student.create.useMutation({
    onSuccess: () => {
      form.reset();
      setImageUrl("");
      toast({
        title: "New Student created",
      });
      utils.student.getAll.invalidate();
    },
    onError: () => {
      toast({
        title: "Couldn't create a new student",
        variant: "destructive",
      });
    },
  });
  const [imageUrl, setImageUrl] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values, imageUrl);
    createStudent.mutate({
      image_url: imageUrl,
      name: values.name,
    });
  }
  return (
    <div className="w-full mt-3 h-[85vh] overflow-y-scroll">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Student Name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <p>Image</p>
          {!imageUrl ? (
            <UploadButton
              className="w-full p-3 border"
              endpoint="imageUploader"
              onClientUploadComplete={(res) => {
                setImageUrl(res[0].url);
              }}
              onUploadError={(error: Error) => {
                toast({ title: `ERROR! ${error.message}` });
              }}
            />
          ) : (
            <div className="flex flex-col">
              <Image
                src={imageUrl}
                width={200}
                height={200}
                alt="cover image"
                className="w-[200px]"
              />
              <Button
                onClick={() => {
                  setImageUrl("");
                }}
                className="w-[200px]"
                variant="outline"
              >
                Choose Another Image
              </Button>
            </div>
          )}
          <Button
            disabled={createStudent.isLoading}
            type="submit"
            className="w-full"
          >
            {createStudent.isLoading && (
              <Loader2 className="mr-1 h-4 w-4 animate-spin" />
            )}
            Add
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default AddStudentForm;
