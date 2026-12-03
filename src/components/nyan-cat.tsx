"use client";
import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";

const getRandomHeight = () => {
  return `${Math.random() * 80 + 5}vh`;
};

const NyanCat = () => {
  const [divs, setDivs] = useState<{ id: string }[]>([]);

  const spawnDiv = useCallback(() => {
    const newDiv = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    setDivs((prevDivs) => [...prevDivs, newDiv]);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        spawnDiv();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [spawnDiv]);

  return (
    <div className="fixed left-0 top-0 w-screen h-screen overflow-hidden z-[-1] pointer-events-none">
      <AnimatePresence>
        {divs.length > 0 && (
          <div className="fixed left-4 top-20 text-xs font-mono text-muted-foreground">
            nyan x{divs.length}
          </div>
        )}
      </AnimatePresence>
      {divs.map((div) => (
        <AnimatedDiv
          key={div.id}
          id={div.id}
          onCompleted={() => {
            setDivs((prev) => prev.filter((d) => d.id !== div.id));
          }}
        />
      ))}
    </div>
  );
};

const AnimatedDiv = ({
  id,
  onCompleted,
}: {
  id: string;
  onCompleted: () => void;
}) => {
  const randY = useMemo(() => getRandomHeight(), []);
  const controls = useAnimationControls();

  React.useEffect(() => {
    controls.start({
      x: "100vw",
      y: randY,
      transition: { duration: 5, ease: "linear" },
    });
  }, [controls, randY]);

  return (
    <motion.div
      key={id}
      initial={{ x: "-20vw", y: randY }}
      animate={controls}
      onAnimationComplete={onCompleted}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/nyan-cat.gif"
        className={cn("fixed z-10 h-40 w-auto")}
        alt="Nyan Cat"
      />
    </motion.div>
  );
};

export default NyanCat;
