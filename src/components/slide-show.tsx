"use client";

// @ts-ignore
import { Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";
import { motion } from "motion/react";
import { Pause, Play } from "lucide-react";

import "@splidejs/react-splide/css";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { useEffect, useRef, useState } from "react";
import {
  REDUCED_MOTION_QUERY,
  useReducedMotion,
} from "@/hooks/use-reduced-motion";

interface SplideInstanceRef {
  splide?: {
    Components?: {
      Autoplay?: {
        play: () => void;
        pause: () => void;
        isPaused: () => boolean;
      };
    };
  };
}

const SlideShow = ({ images }: { images: string[] }) => {
  const [selectedImage, setSelectedImage] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const splideRef = useRef<SplideInstanceRef | null>(null);

  useEffect(() => {
    const shouldReduceMotion =
      prefersReducedMotion ||
      (typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia(REDUCED_MOTION_QUERY).matches);

    if (shouldReduceMotion) {
      splideRef.current?.splide?.Components?.Autoplay?.pause();
      setIsPaused(true);
    }
  }, [prefersReducedMotion]);

  const handleToggleAutoplay = () => {
    const autoplay = splideRef.current?.splide?.Components?.Autoplay;
    if (isPaused) {
      autoplay?.play();
      setIsPaused(false);
    } else {
      autoplay?.pause();
      setIsPaused(true);
    }
  };

  return (
    <>
      <div className="space-y-2">
        <Splide
          ref={splideRef}
          options={{
            autoplay: prefersReducedMotion ? "pause" : true,
            pauseOnHover: true,
            pauseOnFocus: true,
            perPage: 1,
            start: 0,
            rewind: true,
            padding: { left: "3rem", right: "3rem" },
            gap: "1rem",
          }}
          hasTrack={false}
        >
          <SplideTrack>
            {images.map((image, idx) => (
              <SplideSlide key={idx} className="flex items-center">
                <motion.button
                  type="button"
                  className="relative block w-full cursor-zoom-in"
                  onClick={() => {
                    setSelectedImage(image);
                  }}
                >
                  <Image
                    src={image}
                    alt="screenshot"
                    width={1000}
                    height={1000}
                    className="w-full rounded-lg h-auto"
                  />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40 text-white/90 text-sm backdrop-blur-[2px]"
                    variants={{
                      idle: { opacity: 0 },
                      hover: { opacity: 1 },
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    Click to zoom
                  </motion.div>
                </motion.button>
              </SplideSlide>
            ))}
          </SplideTrack>
          <div className="splide__progress">
            <div className="splide__progress__bar"></div>
          </div>
        </Splide>
        <div className="flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleToggleAutoplay}
            aria-pressed={isPaused}
            aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
            className="gap-1.5 text-foreground"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </Button>
        </div>
      </div>
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage('')}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 border-none bg-transparent"
          onClick={() => setSelectedImage('')} >
          <DialogHeader className="sr-only">
            <DialogTitle>Screenshot</DialogTitle>
            <DialogDescription>Zoomed screenshot</DialogDescription>
          </DialogHeader>
          <motion.div>
            <Image
              src={selectedImage || ''}
              alt="screenshot"
              width={1080}
              height={1080}
              className="w-full rounded-lg h-auto max-h-[90vh]"
            />
          </motion.div>
        </DialogContent>
      </Dialog>
    </>

  );
};
export default SlideShow;
