"use client";
import React, { useEffect, useState } from "react";
import { DiMongodb, DiNginx, DiNpm, DiPostgresql, DiVim } from "react-icons/di";
import {
  FaAws,
  FaCss3,
  FaDocker,
  FaEnvelope,
  FaGit,
  FaGithub,
  FaHtml5,
  FaLinkedin,
  FaLinux,
  FaNodeJs,
  FaPhone,
  FaReact,
  FaVuejs,
  FaYarn,
} from "react-icons/fa6";
import {
  RiFirebaseFill,
  RiTailwindCssFill,
} from "react-icons/ri";
import {
  SiExpress,
  SiJavascript,
  SiKubuntu,
  SiPrettier,
  SiTypescript,
  SiVercel,
  SiVisualstudiocode,
} from "react-icons/si";
import { config } from "@/data/config";

// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { TbTerminal2 } from "react-icons/tb";

const CONTACT_LINKS = [
  {
    name: "Email",
    content: config.email,
    href: `mailto:${config.email}`,
    icon: <FaEnvelope className="w-5 h-5" />,
  },
  {
    name: "Phone",
    content: config.phone,
    href: `tel:${config.phone}`,
    icon: <FaPhone className="w-5 h-5" />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    content: config.author,
    icon: <FaLinkedin className="w-5 h-5" />,
  },
  {
    name: "GitHub",
    href: config.social.github,
    content: "/lavang390-max",
    icon: <FaGithub className="w-5 h-5" />,
  },
];

const TOOLS = [
  {
    name: "JavaScript",
    content: "High-level, versatile scripting language powering modern web interactivity",
    icon: <SiJavascript size={"50px"} color={"#f0db4f"} />,
    color: "#f0db4f",
  },
  {
    name: "TypeScript",
    content: "Strongly typed superset of JavaScript for scalable, safer codebases",
    icon: <SiTypescript size={"50px"} color={"#007acc"} />,
    color: "#007acc",
  },
  {
    name: "HTML5",
    content: "Semantic markup foundation for accessible web interfaces",
    icon: <FaHtml5 size={"50px"} color="#e34c26" />,
    color: "#e34c26",
  },
  {
    name: "CSS3",
    content: "Modern layout, responsive design, and fluid visual animations",
    icon: <FaCss3 size={"50px"} color="#264de4" />,
    color: "#264de4",
  },
  {
    name: "Node.js",
    content: "Event-driven JavaScript runtime for fast backend services",
    icon: <FaNodeJs size={"50px"} color="#6cc24a" />,
    color: "#6cc24a",
  },
  {
    name: "React.js",
    content: "Component-based UI library for building interactive web apps",
    icon: <FaReact size={"50px"} color="#61dafb" />,
    color: "#61dafb",
  },
  {
    name: "Docker",
    content: "Containerization platform for consistent local and cloud deployments",
    icon: <FaDocker size={"50px"} color="#2496ed" />,
    color: "#2496ed",
  },
  {
    name: "NginX",
    content: "High-performance web server and reverse proxy",
    icon: <DiNginx size={"50px"} color="#009639" />,
    color: "#009639",
  },
  {
    name: "Vue.js",
    content: "Progressive frontend framework for reactive user interfaces",
    icon: <FaVuejs size={"50px"} color="#41b883" />,
    color: "#41b883",
  },
  {
    name: "Express.js",
    content: "Minimalist Node.js framework for REST APIs and middleware",
    icon: <SiExpress size={"50px"} className="text-zinc-900 dark:text-white" />,
    color: "#000000",
  },
  {
    name: "PostgreSQL",
    content: "Reliable relational database with rich querying and JSON support",
    icon: <DiPostgresql size={"50px"} color="#336791" />,
    color: "#336791",
  },
  {
    name: "MongoDB",
    content: "Flexible NoSQL document database for rapid iteration",
    icon: <DiMongodb size={"50px"} color="#4db33d" />,
    color: "#4db33d",
  },
  {
    name: "Tailwind CSS",
    content: "Utility-first CSS framework for rapid custom UI styling",
    icon: <RiTailwindCssFill size={"50px"} color="#06b6d4" />,
    color: "#06b6d4",
  },
  {
    name: "Firebase",
    content: "Realtime database, auth, and cloud hosting suite",
    icon: <RiFirebaseFill size={"50px"} color="#FFCA28" />,
    color: "#FFCA28",
  },
  {
    name: "Git",
    content: "Distributed version control for clean collaboration and history",
    icon: <FaGit size={"50px"} color="#f05032" />,
    color: "#f05032",
  },
  {
    name: "GitHub",
    content: "Code hosting, pull requests, and CI/CD automation workflows",
    icon: <FaGithub size={"50px"} className="text-zinc-900 dark:text-white" />,
    color: "#000000",
  },
  {
    name: "VS Code",
    content: "Primary code editor with rich extensions and debugging tools",
    icon: <SiVisualstudiocode size={"50px"} color="#007acc" />,
    color: "#007acc",
  },
  {
    name: "VIM",
    content: "Fast modal text editing directly inside the terminal",
    icon: <DiVim size={"50px"} className="text-zinc-900 dark:text-white" />,
    color: "#000000",
  },
  {
    name: "Prettier",
    content: "Opinionated code formatter for consistent project style",
    icon: <SiPrettier size={"50px"} color="#f7b93c" />,
    color: "#f7b93c",
  },
  {
    name: "NPM",
    content: "JavaScript package registry and dependency workflow tool",
    icon: <DiNpm size={"50px"} color="#CB3837" />,
    color: "#CB3837",
  },
  {
    name: "Yarn",
    content: "Fast, deterministic dependency manager for Node projects",
    icon: <FaYarn size={"50px"} color="#2C8EBB" />,
    color: "#2C8EBB",
  },
  {
    name: "Vercel",
    content: "Zero-config edge platform for Next.js previews and production",
    icon: <SiVercel size={"50px"} className="text-zinc-900 dark:text-white" />,
    color: "#000000",
  },
  {
    name: "Linux",
    content: "Open-source OS environment for development and production servers",
    icon: <FaLinux size={"50px"} className="text-zinc-900 dark:text-white" />,
    color: "#000000",
  },
  {
    name: "Kubuntu",
    content: "KDE Plasma Ubuntu desktop flavor for Linux productivity",
    icon: <SiKubuntu size={"50px"} color="#0077C4" />,
    color: "#0077C4",
  },
  {
    name: "Terminal",
    content: "Command-line shell for scripting, builds, and server tooling",
    icon: <TbTerminal2 size={"50px"} className="text-zinc-900 dark:text-white" />,
    color: "#000000",
  },
  {
    name: "AWS",
    content: "Cloud infrastructure services for compute, storage, and scaling",
    icon: <FaAws size={"50px"} color="#ff9900" />,
    color: "#ff9900",
  },
];

function Page() {
  const [toolsLoaded, setToolsLoaded] = useState(false);
  const [activeTool, setActiveTool] = useState(TOOLS[0]);
  useEffect(() => {
    setToolsLoaded(true);
  }, []);
  return (
    <div className="container mx-auto px-4 md:px-[50px] xl:px-[160px] text-zinc-800 dark:text-zinc-300 pt-24 pb-20">
      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="w-full lg:basis-1/4 shrink-0">
          <div
            className="p-4 md:p-6 lg:p-8 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-950/60"
            style={{
              backdropFilter: "blur(8px)",
            }}
          >
            <div className="flex flex-row lg:flex-col items-center gap-4 lg:gap-0">
              <div className="flex justify-center items-center lg:w-full lg:aspect-square bg-zinc-200 dark:bg-zinc-800 rounded-xl lg:mb-5 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="rounded-full p-2 lg:p-6 w-[88px] md:w-[130px] lg:w-[180px] aspect-square object-cover"
                  alt={config.author}
                  src="/assets/me.jpg"
                />
              </div>
              <div className="flex flex-col gap-2 lg:items-center">
                <p className="text-center text-xl font-semibold">{config.author}</p>
                <div className="text-xs bg-zinc-200 dark:bg-zinc-700 w-fit px-3 py-1 rounded-full">
                  Full-Stack Web Developer
                </div>
              </div>
            </div>
            <div className="mt-6 lg:mt-0">
              <hr className="my-6 lg:my-8 border-zinc-300 dark:border-zinc-700" />
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="flex items-center px-3 gap-3 w-full h-12 border-zinc-300 dark:border-zinc-700 bg-zinc-100/80 dark:bg-zinc-900/80 hover:border-zinc-500 border rounded-md transition-colors"
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      <div className="w-6 flex justify-center shrink-0">{link.icon}</div>
                      <div className="flex flex-col min-w-0">
                        <div className="text-sm font-medium">{link.name}</div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                          {link.content}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
        <main className="w-full lg:basis-3/4 min-w-0">
          <div
            className="p-6 md:p-10 border rounded-2xl border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-950/60"
            style={{ backdropFilter: "blur(8px)" }}
          >
            <h1 className="text-3xl font-bold mb-6">About me</h1>
            <p className="mb-6 leading-relaxed">
              Hey there! I&apos;m {config.author}, a Fullstack developer passionate about
              creating meaningful digital experiences and interactive 3D web interfaces.
              I thrive on turning ideas into reality through clean code, thoughtful motion,
              and modern web architecture.
            </p>
            <p className="mb-10 leading-relaxed">
              When I&apos;m not coding, you can find me exploring new web technologies,
              reading books, or playing badminton while brainstorming my next creative project.
            </p>
            <h2 className="text-2xl font-bold mb-6">Stuff I use</h2>
            <div className="mb-4">
              {!toolsLoaded ? (
                <p className="h-[100px]"></p>
              ) : (
                <Splide
                  options={{
                    type: "loop",
                    interval: 2000,
                    autoplay: true,
                    pagination: false,
                    speed: 1500,
                    perPage: 5,
                    breakpoints: {
                      640: { perPage: 3 },
                      1024: { perPage: 4 },
                    },
                    perMove: 1,
                    rewind: true,
                    easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                    arrows: false,
                  }}
                  aria-label="Tools and technologies"
                >
                  {[...TOOLS].reverse().map((tool) => (
                    <SplideSlide key={tool.name}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveTool(tool)}
                        onClick={() => setActiveTool(tool)}
                        title={tool.name}
                        className="w-fit p-3 border border-zinc-300 dark:border-zinc-700 bg-zinc-100/60 dark:bg-zinc-900/60 hover:border-zinc-500 rounded-xl transition-transform hover:scale-105"
                      >
                        {tool.icon}
                      </button>
                    </SplideSlide>
                  ))}
                </Splide>
              )}
            </div>
            <div className="mt-4 p-4 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-100/60 dark:bg-zinc-900/50">
              <div className="text-sm font-semibold">{activeTool.name}</div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                {activeTool.content}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Page;
