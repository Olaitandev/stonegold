import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface CtaProps {
  ctaEnabled: boolean;
  text: string;
  link: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
}

export function Cta({ cta }: Readonly<{ cta: CtaProps }>) {
  const { text, link, variant = "default", size = "default" } = cta;
  return (
    <Button variant={variant} className="py-6">
      <Link href={link || "#"} className="flex items-center gap-2">
        {text}
        {variant === "default" && <ArrowRight aria-hidden />}
      </Link>
    </Button>
  );
}
