import Spline from "@splinetool/react-spline";
import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { AccessibleWebGLCanvas } from "@/components/accessible-webgl-canvas";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist or has been moved.",
};

const NotFoundPage = () => {
  return (
    <AccessibleWebGLCanvas
      className="relative min-h-screen w-full overflow-hidden bg-background"
      canvasClassName="fixed inset-0 h-full w-full pointer-events-none"
      fallback={null}
      canvas={
        <Spline
          scene="/portfolio/assets/404.splinecode"
          style={{ height: "100vh", width: "100%" }}
        />
      }
    >
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        <div className="max-w-md rounded-xl border border-border bg-background/85 p-8 shadow-lg backdrop-blur-md">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Error 404
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "cursor-can-hover"
              )}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </AccessibleWebGLCanvas>
  );
};

export default NotFoundPage;
