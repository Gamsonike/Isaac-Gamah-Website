import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost-dark" | "ghost-light";

const variants: Record<Variant, string> = {
  // On dark (Midnight) backgrounds
  primary: "bg-white text-black hover:bg-ice",
  secondary: "border border-white/60 text-white hover:border-white hover:bg-white/10",
  // On light backgrounds
  "ghost-dark": "bg-[#e6e6e6] text-black hover:bg-ice",
  "ghost-light": "border border-line text-white hover:border-ice",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200",
    variants[variant],
    variant.endsWith("light") || variant === "ghost-dark" ? "focus-dark" : "",
    className,
  );
}

type Props = { variant?: Variant; children: ReactNode; className?: string } & Omit<ComponentProps<typeof Link>, "className">;

/** Link styled as a button. Internal hrefs use next/link; external open safely in a new tab. */
export function ButtonLink({ variant = "primary", className, children, href, ...rest }: Props) {
  const external = typeof href === "string" && /^(https?:|mailto:)/.test(href);
  if (external) {
    const isMail = href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={buttonClasses(variant, className)}
        {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClasses(variant, className)} {...rest}>
      {children}
    </Link>
  );
}
