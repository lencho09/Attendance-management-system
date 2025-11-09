import { ProductCard } from "@/components/cards/ProductCard";
import { SiteHeader } from "@/components/layouts/header/header";
import { ContentSection } from "@/components/shells/ContentSection";
import { Shell } from "@/components/shells/shell";
import { Button } from "@/components/ui/button";
import { authOptions } from "@/server/auth";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const Home = async () => {
  let session: any = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/attendance");
  }
  return (
    <>
      <SiteHeader />
      <Shell className="max-w-7xl">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-4 py-24 text-center md:py-32">
          <h1 className="font-bold text-2xl sm:text-5xl md:text-6xl lg:text-7xl">
            Effortless Attendance Management
          </h1>
          <p className="max-w-[42rem] text-balance leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Track, monitor, and manage your students' attendance with ease.
          </p>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </section>
      </Shell>
    </>
  );
};

export default Home;
