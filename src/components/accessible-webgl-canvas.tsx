"use client";

import React, { Component, Suspense, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Gracefully degrade decorative WebGL canvas when WebGL is unavailable or fails.
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export interface AccessibleWebGLCanvasProps {
  /** Decorative WebGL/Spline canvas element(s) to hide from assistive technologies. */
  canvas: React.ReactNode;
  /** Semantic DOM companion content rendered outside aria-hidden. */
  children?: React.ReactNode;
  /** Optional className for the outer wrapper (used when children are provided). */
  className?: string;
  /** Optional className for the decorative canvas container. */
  canvasClassName?: string;
  /** Optional Suspense fallback while the decorative canvas loads. */
  fallback?: React.ReactNode;
}

/**
 * Shared wrapper for decorative WebGL canvases that marks both the canvas container
 * and any nested `<canvas>` elements with `aria-hidden="true"` and `tabindex="-1"`,
 * isolates WebGL failures via an ErrorBoundary, and renders a semantic DOM companion slot.
 */
export function AccessibleWebGLCanvas({
  canvas,
  children,
  className,
  canvasClassName,
  fallback = null,
}: AccessibleWebGLCanvasProps) {
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const markCanvasesDecorative = () => {
      const canvases = container.querySelectorAll("canvas");
      canvases.forEach((el) => {
        if (el.getAttribute("aria-hidden") !== "true") {
          el.setAttribute("aria-hidden", "true");
        }
        if (el.getAttribute("tabindex") !== "-1") {
          el.setAttribute("tabindex", "-1");
        }
      });
    };

    markCanvasesDecorative();

    const observer = new MutationObserver(markCanvasesDecorative);
    observer.observe(container, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  const decorativeCanvas = (
    <div
      ref={canvasContainerRef}
      aria-hidden="true"
      className={canvasClassName}
    >
      <WebGLErrorBoundary>
        <Suspense fallback={fallback}>{canvas}</Suspense>
      </WebGLErrorBoundary>
    </div>
  );

  if (!children) {
    return decorativeCanvas;
  }

  return (
    <div className={cn("relative", className)}>
      {decorativeCanvas}
      {children}
    </div>
  );
}

export default AccessibleWebGLCanvas;
