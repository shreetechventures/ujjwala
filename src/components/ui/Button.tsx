import { ArrowRight } from "lucide-react";
export function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "dark";
  className?: string;
}) {
  const styles = {
    primary: "bg-orange text-white hover:bg-orange-dark",
    outline: "border border-white/70 text-white hover:bg-white hover:text-navy",
    dark: "border border-navy text-navy hover:bg-navy hover:text-white",
  };
  const content = (
    <>
      {children}
      <ArrowRight size={16} />
    </>
  );
  return href ? (
    <a
      href={href}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition-colors ${styles[variant]} ${className}`}
    >
      {content}
    </a>
  ) : (
    <button
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition-colors ${styles[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
