import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const UPCOMING_TOPICS = [
  {
    title: "Building an Interactive 3D Keyboard Portfolio with Spline & GSAP",
    tag: "3D & Motion",
    summary:
      "How scroll-triggered camera transforms and keycap hover states bring a static portfolio to life.",
  },
  {
    title: "Balancing WebGL Performance and Responsive UI in Next.js",
    tag: "Performance",
    summary:
      "Lazy loading 3D scenes, managing preloader states, and keeping mobile interactions snappy.",
  },
];

function Page() {
  return (
    <div className="container mx-auto px-4 md:px-12 xl:px-40 pt-28 pb-20 min-h-[80vh] text-zinc-800 dark:text-zinc-200">
      <div className="max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-300 dark:border-zinc-700 text-xs mb-6 bg-white/60 dark:bg-zinc-900/60">
          <Sparkles className="w-3.5 h-3.5" />
          Dev Notes &amp; Writing
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-10">
          Articles and engineering notes are currently in progress. Here is what&apos;s coming next.
        </p>

        <div className="grid gap-4 mb-10">
          {UPCOMING_TOPICS.map((topic) => (
            <div
              key={topic.title}
              className="p-6 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  {topic.tag}
                </span>
                <span className="text-xs text-zinc-500 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Draft
                </span>
              </div>
              <h2 className="text-lg font-semibold mb-1">{topic.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {topic.summary}
              </p>
            </div>
          ))}
        </div>

        <Link href="/">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default Page;
