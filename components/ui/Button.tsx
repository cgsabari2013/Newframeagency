"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type ReactNode, type MouseEvent } from "react";

type Variant = "primary" | "secondary" | "dark" | "light" | "ghost";
type Props = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: ReactNode | false;
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

const styles: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,#790C13_0%,#B0230F_55%,#F0440B_100%)] bg-[length:160%_160%] bg-left hover:bg-right shadow-btn",
  secondary: "text-burgundy bg-cream border-[1.5px] border-burgundy hover:bg-white shadow-[0_1px_0_rgba(255,255,255,.9)_inset]",
  dark: "text-cream bg-charcoal hover:bg-black shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_8px_20px_-10px_rgba(0,0,0,.6)]",
  light: "text-burgundy bg-cream-soft hover:bg-white shadow-[inset_0_1px_0_#fff,0_8px_24px_-12px_rgba(0,0,0,.45)]",
  ghost: "text-burgundy hover:bg-burgundy/5",
};
const sizes = { sm: "h-10 px-4 text-[14px]", md: "h-12 px-6 text-[15px]", lg: "h-14 px-7 text-[16px]" };

/** iOS-inspired pill button: gradient + glass highlight, magnetic hover, arrow nudge, press scale, click ripple. */
export function Button({ href, children, variant = "primary", size = "md", icon, external, className = "", type = "button", onClick, disabled, ariaLabel }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const move = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.18);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const leave = () => { x.set(0); y.set(0); };
  const down = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples((p) => p.filter((q) => q.id !== id)), 650);
  };

  const iconEl = icon === false ? null : icon ?? <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.2} />;
  const cls = `group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-display font-semibold tracking-[-0.01em] transition-[background-position,background-color,box-shadow,color] duration-500 ease-out disabled:opacity-60 ${styles[variant]} ${sizes[size]} ${className}`;

  const inner = (
    <>
      {(variant === "primary" || variant === "dark") && (
        <span aria-hidden className="pointer-events-none absolute inset-x-3 top-[2px] h-1/2 rounded-full bg-gradient-to-b from-white/25 to-transparent" />
      )}
      <span className="relative z-[1]">{children}</span>
      {iconEl && (
        <span className="relative z-[1] -mr-1 grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-white/15 transition-transform duration-300 group-hover/btn:rotate-45" aria-hidden>
          {iconEl}
        </span>
      )}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden
          className="pointer-events-none absolute h-8 w-8 rounded-full bg-white/40"
          style={{ left: r.x - 16, top: r.y - 16 }}
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 9, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </>
  );

  const motionProps = {
    style: { x: sx, y: sy },
    whileTap: reduce ? undefined : { scale: 0.96 },
    onMouseMove: move,
    onMouseLeave: leave,
    onMouseDown: down,
    "data-cursor": "button",
  } as const;

  if (href) {
    const isExternal = external || /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal)
      return (
        <motion.a ref={ref as never} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={ariaLabel} className={cls} onClick={onClick} {...motionProps}>
          {inner}
        </motion.a>
      );
    return (
      <motion.span className="inline-flex" {...motionProps} ref={ref as never}>
        <Link href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>
          {inner}
        </Link>
      </motion.span>
    );
  }
  return (
    <motion.button ref={ref as never} type={type} disabled={disabled} aria-label={ariaLabel} onClick={onClick} className={cls} {...motionProps}>
      {inner}
    </motion.button>
  );
}
