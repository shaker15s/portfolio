"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub size={"24"} color={"#fff"} aria-hidden="true" />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin size={"24"} color={"#fff"} aria-hidden="true" />,
  },
  {
    name: "Twitter",
    href: config.social.twitter,
    icon: <SiX size={"24"} color={"#fff"} aria-hidden="true" />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: <SiInstagram size={"24"} color={"#fff"} aria-hidden="true" />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10">
      {show &&
        BUTTONS.map((button) => (
          <Button asChild variant={"ghost"} key={button.name}>
            <Link
              href={button.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={button.name}
            >
              {button.icon}
            </Link>
          </Button>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
