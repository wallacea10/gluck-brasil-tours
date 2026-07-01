import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type AnimationVariant = "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale-up" | "scale-down" | "blur-in";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "span";
  variant?: AnimationVariant;
  y?: number;
  x?: number;
  scale?: number;
  once?: boolean;
  duration?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  variant = "fade-up",
  y = 32,
  x = 32,
  scale = 0.92,
  once = true,
  duration = 800,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            if (once) io.unobserve(e.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const getInitialTransform = () => {
    switch (variant) {
      case "fade-up": return `translateY(${y}px)`;
      case "fade-down": return `translateY(-${y}px)`;
      case "fade-left": return `translateX(${x}px)`;
      case "fade-right": return `translateX(-${x}px)`;
      case "scale-up": return `translateY(${y / 2}px) scale(${scale})`;
      case "scale-down": return `translateY(-${y / 2}px) scale(${scale})`;
      case "blur-in": return `translateY(${y / 2}px)`;
      default: return `translateY(${y}px)`;
    }
  };

  const getVisibleTransform = () => {
    switch (variant) {
      case "scale-up":
      case "scale-down":
        return "translateY(0) scale(1)";
      default:
        return "translate(0, 0) scale(1)";
    }
  };

  const getFilter = () => {
    if (variant === "blur-in") {
      return visible ? "blur(0px)" : "blur(8px)";
    }
    return undefined;
  };

  return (
    <Tag
      ref={ref as never}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        transform: visible ? getVisibleTransform() : getInitialTransform(),
        opacity: visible ? 1 : 0,
        filter: getFilter(),
      }}
      className={cn(
        "transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/* Stagger container: children animate with auto-incremental delay */
type StaggerProps = {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  as?: "div" | "ul" | "ol";
};

export function StaggerReveal({
  children,
  className,
  staggerDelay = 120,
  as: Tag = "div",
}: StaggerProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div
              key={i}
              style={{
                transitionDelay: visible ? `${i * staggerDelay}ms` : "0ms",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transitionDuration: "700ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            >
              {child}
            </div>
          ))
        : children}
    </Tag>
  );
}
