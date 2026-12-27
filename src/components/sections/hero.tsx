import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 pb-32 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col">
              <div>
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    Hi, I am
                    <br className="md:hidden" />
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "-ml-[2px] md:-ml-[6px] leading-[1.1] md:leading-none font-thin text-slate-800 text-left",
                          "text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl",
                          "cursor-default font-display neural-gradient-text"
                        )}
                      >
                        {config.author.split(" ")[0]}
                        <br />
                        {config.author.split(" ")[1]}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      Full-Stack Developer & Creative Technologist
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start mt-4 md:mt-4 font-normal text-sm sm:text-md text-cyan-500/80 dark:text-cyan-400/90",
                      "cursor-default font-display sm:text-xl md:text-2xl uppercase tracking-[0.2em]"
                    )}
                  >
                    Full-Stack Developer & Creative Technologist
                  </p>
                </BlurIn>
              </div>
              
              <div className="mt-8 flex flex-col gap-3 w-fit">
                <BoxReveal delay={2} width="100%">
                  <Button
                    asChild
                    className="flex items-center gap-2 w-full neural-glow-hover transition-all duration-300"
                  >
                    <Link
                      href={"https://drive.google.com/file/d/1VI_RcB-9Rt2oY7BoHLJ238L2QrKyQYbI/view?usp=sharing"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <File size={24} aria-hidden="true" />
                      <span>Resume</span>
                    </Link>
                  </Button>
                </BoxReveal>
                
                <div className="md:self-start flex gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Button
                        asChild
                        variant={"outline"}
                        className="block w-full overflow-hidden hover:border-cyan-500/50 transition-colors"
                      >
                        <Link href={"#contact"}>Hire Me</Link>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Let&apos;s Build Something Amazing! 🚀</p>
                    </TooltipContent>
                  </Tooltip>
                  
                  <div className="flex items-center h-full gap-2">
                    <Button
                      asChild
                      variant={"outline"}
                      className="hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <Link
                        href={config.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                      >
                        <SiGithub size={20} aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant={"outline"}
                      className="hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <Link
                        href={config.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <SiLinkedin size={20} aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant={"outline"}
                      className="hover:text-pink-500 hover:border-pink-500/50 transition-all duration-300"
                    >
                      <Link
                        href={config.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <SiInstagram size={20} aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant={"outline"}
                      className="hover:text-blue-400 hover:border-blue-400/50 transition-all duration-300"
                    >
                      <Link
                        href={config.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X (Twitter)"
                      >
                        <SiX size={20} aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
