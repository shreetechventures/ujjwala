import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { navItems } from "../../data/siteData";
import { useScrollSpy } from "../../hooks/useScrollSpy";
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(navItems.map((item) => item.href.slice(1)));
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled || open ? "bg-navy shadow-lg" : "bg-navy/80"}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="focus-ring flex items-center gap-2 text-lg font-extrabold tracking-tight text-white"
        >
          <img src="/brand-mark.svg" alt="" width="32" height="32" className="rounded" />
          Ujjawal <span className="text-orange-light">Engineering</span>
          <span className="ml-1 text-[10px] font-medium uppercase tracking-widest text-blue-200">
            Pune
          </span>
        </a>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`focus-ring border-b-2 py-2 text-xs font-semibold transition-colors ${active === item.href.slice(1) ? "border-orange text-white" : "border-transparent text-blue-100 hover:text-white"}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact-form"
            className="focus-ring rounded-sm bg-orange px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-dark"
          >
            Get a Quote
          </a>
        </nav>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="focus-ring text-white lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-20 bg-navy px-5 pb-7 shadow-xl transition-transform lg:hidden ${open ? "translate-y-0" : "-translate-y-[140%]"}`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="focus-ring border-b border-white/10 py-4 text-sm font-semibold text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact-form"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex items-center justify-center gap-2 bg-orange py-3 text-sm font-bold text-white"
          >
            Get a Quote <Phone size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
