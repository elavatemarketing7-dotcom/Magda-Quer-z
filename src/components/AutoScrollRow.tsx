import { useRef, useEffect, ReactNode } from "react";

interface AutoScrollRowProps {
  children: ReactNode;
  id: string;
  speedMultiplier?: number; // lower is slower
}

export default function AutoScrollRow({ children, id, speedMultiplier = 1 }: AutoScrollRowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInteracting = useRef(false);
  const scrollDirection = useRef(1); // 1 = forward, -1 = backward
  const lastScrollPos = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Initialize position to match the actual initial scrollLeft
    lastScrollPos.current = container.scrollLeft;

    let animationId: number;

    const scroll = () => {
      if (isInteracting.current) {
        // Track where user manually scrolled to
        lastScrollPos.current = container.scrollLeft;
        animationId = requestAnimationFrame(scroll);
        return;
      }

      // Add precise increment
      lastScrollPos.current += speedMultiplier * scrollDirection.current;

      // Bound check and direction toggle
      const maxScroll = container.scrollWidth - container.clientWidth;
      
      if (lastScrollPos.current >= maxScroll - 1) {
        lastScrollPos.current = maxScroll - 1;
        scrollDirection.current = -1; // Reverse
      } else if (lastScrollPos.current <= 1) {
        lastScrollPos.current = 1;
        scrollDirection.current = 1; // Go forward
      }

      // Set actual scrollLeft
      container.scrollLeft = lastScrollPos.current;

      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    // Event listeners to pause auto-scrolling during interaction
    const handleStartInteraction = () => {
      isInteracting.current = true;
    };

    const handleEndInteraction = () => {
      isInteracting.current = false;
      // Capture the scrolled value when interaction finishes
      lastScrollPos.current = container.scrollLeft;
    };

    container.addEventListener("mouseenter", handleStartInteraction);
    container.addEventListener("mouseleave", handleEndInteraction);
    container.addEventListener("touchstart", handleStartInteraction, { passive: true });
    container.addEventListener("touchend", handleEndInteraction);
    
    // Track scroll events to dynamically update position if user scrolls with mouse wheel/trackpad
    const handleScroll = () => {
      if (isInteracting.current) {
        lastScrollPos.current = container.scrollLeft;
      }
    };
    container.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("mouseenter", handleStartInteraction);
      container.removeEventListener("mouseleave", handleEndInteraction);
      container.removeEventListener("touchstart", handleStartInteraction);
      container.removeEventListener("touchend", handleEndInteraction);
      container.removeEventListener("scroll", handleScroll);
    };
  }, [speedMultiplier]);

  return (
    <div className="relative w-full">
      {/* Visual fading gradient hints on sides to show it scrolls */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-dark-950 to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-dark-950 to-transparent pointer-events-none z-10" />

      {/* Actual horizontal scrolling list */}
      <div
        ref={containerRef}
        id={id}
        className="flex flex-nowrap overflow-x-auto gap-4 md:gap-6 py-4 px-2 select-none scrollbar-none"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
          scrollBehavior: "auto",
        }}
      >
        {children}
      </div>
    </div>
  );
}
