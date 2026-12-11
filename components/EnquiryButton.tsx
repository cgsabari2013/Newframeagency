"use client";
import type { ReactNode } from "react";
import { Button } from "./ui/Button";
import { useEnquiry } from "./EnquiryProvider";
import type { FormType } from "@/lib/leads";

export function EnquiryButton({ type, service, children, variant, size, icon, className, onOpen }: {
  type: FormType; service?: string; children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "light" | "ghost"; size?: "sm" | "md" | "lg"; icon?: ReactNode | false; className?: string; onOpen?: () => void;
}) {
  const open = useEnquiry();
  return (
    <Button variant={variant} size={size} icon={icon} className={className} onClick={() => { onOpen?.(); open({ type, service }); }}>
      {children}
    </Button>
  );
}
