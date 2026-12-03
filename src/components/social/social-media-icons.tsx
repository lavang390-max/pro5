"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import {
  SiFacebook,
  SiGithub,
  SiInstagram,
  SiLinkedin,
  SiTwitter,
} from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub className="w-5 h-5" />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin className="w-5 h-5" />,
  },
  {
    name: "Twitter",
    href: config.social.twitter,
    icon: <SiTwitter className="w-5 h-5" />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: <SiInstagram className="w-5 h-5" />,
  },
  {
    name: "Facebook",
    href: config.social.facebook,
    icon: <SiFacebook className="w-5 h-5" />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10 flex items-center gap-1">
      {show &&
        BUTTONS.map((button) => (
          <Link
            href={button.href}
            key={button.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={button.name}
          >
            <Button variant={"ghost"} size="icon" aria-label={button.name}>
              {button.icon}
            </Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
