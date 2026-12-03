"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import projects, { Project } from "@/data/projects";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "@/components/ui/animated-modal";
import SmoothScroll from "@/components/smooth-scroll";
import { FloatingDock } from "@/components/ui/floating-dock";

function Page() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[140px] text-zinc-800 dark:text-zinc-200 min-h-screen pt-28 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">Projects</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Explore featured builds, tech stacks, and live previews.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <li
            key={project.id}
            className="flex flex-col border border-zinc-300 dark:border-zinc-700 rounded-xl overflow-hidden bg-white/60 dark:bg-zinc-950/60 backdrop-blur-sm hover:border-zinc-500 transition-colors"
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}

const ProjectCard = ({ project }: { project: Project }) => {
  const isInternal = project.live.startsWith("/");
  return (
    <Modal>
      <div className="relative h-48 w-full overflow-hidden bg-zinc-900">
        <Image
          src={project.src}
          alt={project.title}
          fill
          unoptimized={project.src.endsWith(".svg")}
          className="object-cover hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 text-xs bg-black/75 text-white px-2.5 py-1 rounded-full">
          {project.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
          <div className="flex flex-wrap gap-1.5">
            {[...project.skills.frontend, ...project.skills.backend]
              .slice(0, 5)
              .map((skill) => (
                <span
                  key={skill.title}
                  className="text-xs px-2 py-0.5 rounded-md border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                >
                  {skill.title}
                </span>
              ))}
          </div>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <ModalTrigger className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-3 rounded-md text-xs font-medium">
            Details
          </ModalTrigger>
          <Link
            href={project.live}
            target={isInternal ? undefined : "_blank"}
            rel={isInternal ? undefined : "noopener noreferrer"}
          >
            <Button variant="outline" size="sm" className="gap-1">
              {isInternal ? "Explore" : "Live"} <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          {project.github && (
            <Link href={project.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-9 w-9" aria-label="GitHub repository">
                <Github className="w-4 h-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
        <SmoothScroll isInsideModal={true}>
          <ModalContent>
            <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
              {project.title}
            </h4>
            <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
              {project.skills.frontend?.length > 0 && (
                <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
                  <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
                    Frontend
                  </p>
                  <FloatingDock items={project.skills.frontend} />
                </div>
              )}
              {project.skills.backend?.length > 0 && (
                <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
                  <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
                    Backend
                  </p>
                  <FloatingDock items={project.skills.backend} />
                </div>
              )}
            </div>
            {project.content}
          </ModalContent>
        </SmoothScroll>
        <ModalFooter className="gap-4">
          <ModalClose className="px-3 py-1.5 bg-gray-200 text-black dark:bg-black dark:text-white border border-gray-300 dark:border-zinc-700 rounded-md text-sm">
            Cancel
          </ModalClose>
          <Link
            href={project.live}
            target={isInternal ? undefined : "_blank"}
            rel={isInternal ? undefined : "noopener noreferrer"}
          >
            <Button size="sm" className="gap-1">
              {isInternal ? "Explore" : "Visit"} <ArrowUpRight className="w-4 h-4" />
            </Button>
          </Link>
        </ModalFooter>
      </ModalBody>
    </Modal>
  );
};

export default Page;
