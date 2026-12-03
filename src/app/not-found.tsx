import Spline from "@splinetool/react-spline";
import Link from "next/link";
import React, { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center text-sm text-zinc-500">
            Loading 3D scene...
          </div>
        }
      >
        <Spline scene="/assets/404.spline" style={{ height: "100vh" }} />
      </Suspense>
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <Link href="/">
          <Button variant="outline" className="gap-2 backdrop-blur-md bg-white/70 dark:bg-black/70">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
