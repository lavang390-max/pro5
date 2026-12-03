import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiDocker,
  SiPostgresql,
  SiShadcnui,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import { config } from "@/data/config";

const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live: string; repo?: string }) => {
  const isInternal = live.startsWith("/");
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link
        className="font-mono underline flex gap-2"
        rel={isInternal ? undefined : "noopener noreferrer"}
        target={isInternal ? undefined : "_blank"}
        href={live}
      >
        <Button variant={"default"} size={"sm"}>
          {isInternal ? "Explore" : "Visit Website"}
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  shadcn: {
    title: "Shadcn UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  three: {
    title: "Three.js",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  spline: {
    title: "Spline 3D",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "portfolio",
    category: "3D Portfolio",
    title: "My 3D Portfolio",
    src: `${BASE_PATH}/portfolio/landing.png`,
    screenshots: ["landing.png", "skills.png", "navbar.png"],
    live: config.site,
    github: config.social.github,
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.three,
        PROJECT_SKILLS.spline,
        PROJECT_SKILLS.framerMotion,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.shadcn,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Website portfolio cá nhân với trải nghiệm 3D tương tác: bàn phím cơ
            3D (Spline + GSAP ScrollTrigger), thẻ tên đeo dây 3D (Three.js) có
            vật lý kéo thả, cùng giao diện sáng/tối và nhiều chi tiết ẩn thú vị.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Interactive 3D Keyboard &amp; HUD
          </TypographyH3>
          <p className="font-mono mb-2">
            Mỗi phím trên bàn phím 3D đại diện cho một công nghệ; người dùng có
            thể rê chuột, bấm trực tiếp hoặc chọn từ thanh Skill Inspector.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/landing.png`,
              `${BASE_PATH}/portfolio/skills.png`,
            ]}
          />
          <TypographyH3 className="my-4 mt-8">Motion &amp; Navigation</TypographyH3>
          <p className="font-mono mb-2">
            Chuyển cảnh mượt với Framer Motion, Lenis smooth scroll và thanh
            điều hướng nhanh giữa các góc nhìn 3D.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/portfolio/navbar.png`,
              `${BASE_PATH}/portfolio/projects.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "3d-lanyard-lab",
    category: "WebGL • Three.js",
    title: "3D Lanyard Badge",
    src: `${BASE_PATH}/custom/webgl-lab.svg`,
    screenshots: ["webgl-lab.svg"],
    live: "/#hero",
    github: config.social.github,
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.three,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Thử nghiệm đồ họa WebGL thuần với Three.js tạo thẻ tên đeo dây treo
            từ mép trên màn hình, kết hợp vật lý con lắc đàn hồi, raycasting
            xuyên nền và thao tác phóng to / lật hai mặt.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <ul className="list-disc ml-6 font-mono space-y-2 my-4">
            <li>
              <strong>Dynamic Ribbon Strap:</strong> Dải dây dệt cập nhật hình
              học theo đường cong <code>CatmullRomCurve3</code> ở 60fps.
            </li>
            <li>
              <strong>Spring Pendulum &amp; Throw:</strong> Tính vận tốc thả tay
              để thẻ lắc mạnh và trở về cân bằng tự nhiên.
            </li>
            <li>
              <strong>Click-to-Zoom &amp; Double-Click Flip:</strong> Phóng to
              xem chi tiết ảnh/thông tin hoặc lật xem mặt sau.
            </li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "upcoming-build",
    category: "In Progress",
    title: "Next Project (Coming Soon)",
    src: `${BASE_PATH}/custom/coming-soon.svg`,
    screenshots: ["coming-soon.svg"],
    live: "/#contact",
    github: config.social.github,
    skills: {
      frontend: [
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.docker,
      ],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Vị trí dành cho dự án tiếp theo của {config.author}. Hiện tại tôi
            đang tập trung vào các sản phẩm web full-stack, giao diện 3D tương
            tác và tối ưu trải nghiệm người dùng.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">
            Bạn có ý tưởng muốn hợp tác?
          </TypographyH3>
          <p className="font-mono mb-4">
            Hãy nhắn cho tôi qua mục Contact hoặc email{" "}
            <a href={`mailto:${config.email}`} className="underline">
              {config.email}
            </a>{" "}
            để cùng xây dựng dự án tiếp theo.
          </p>
        </div>
      );
    },
  },
];

export default projects;
