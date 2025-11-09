"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { SidebarNavItem } from "@/types";
import { ChevronLeftIcon } from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";

import { Icons } from "../icons";
import React from "react";
import {
  Calendar,
  DollarSign,
  StoreIcon,
  UserCircle2Icon,
  UserIcon,
} from "lucide-react";

export function SidebarNav({ items, className, ...props }: any) {
  console.log(items);
  const segment = useSelectedLayoutSegment();

  if (!items?.length) return null;

  return (
    <div className={cn("flex w-full flex-col gap-2", className)} {...props}>
      <Link aria-label={"attendance"} href={"/attendance"}>
        <span
          className={cn(
            "group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted hover:text-foreground",
            "/attendance".includes(String(segment))
              ? "bg-muted font-medium text-foreground"
              : "text-muted-foreground"
          )}
        >
          <Calendar className="mr-2 w-4 h-4" aria-hidden="true" />
          <span>Attendance</span>
        </span>
      </Link>
      <Link aria-label={"students"} href={"/students"}>
        <span
          className={cn(
            "group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted hover:text-foreground",
            "/students".includes(String(segment))
              ? "bg-muted font-medium text-foreground"
              : "text-muted-foreground"
          )}
        >
          <StoreIcon className="mr-2 w-4 h-4" aria-hidden="true" />
          <span>Students</span>
        </span>
      </Link>
      <Link aria-label={"Account"} href={"/account"}>
        <span
          className={cn(
            "group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:bg-muted hover:text-foreground",
            "/account".includes(String(segment))
              ? "bg-muted font-medium text-foreground"
              : "text-muted-foreground"
          )}
        >
          <UserCircle2Icon className="mr-2 w-4 h-4" aria-hidden="true" />
          <span>Account</span>
        </span>
      </Link>
    </div>
  );
}
export default SidebarNav;
