import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ATHLETE, NAV_LINKS } from "../../data/athlete";

export default function Navbar() {
  const { pathname } = useLocation();
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-[#0D0D0D]/12">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          aria-label="RAMSUJIN Home"
          className="inline-flex min-h-[44px] items-center text-[#0D0D0D] transition-colors hover:text-[#D31027]"
        >
          <span className="font-iron text-2xl uppercase leading-none tracking-[0.04em]">
            RS
          </span>
        </NavLink>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              aria-current={pathname === link.to ? "page" : undefined}
              className="relative inline-flex min-h-[38px] items-center px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 bg-[#D31027]"
                      transition={{ type: "spring", stiffness: 440, damping: 36 }}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      isActive ? "text-white" : "text-[#0D0D0D] hover:text-[#D31027]"
                    }`}
                  >
                    {link.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex h-11 w-11 items-center justify-center border lg:hidden transition-colors cursor-pointer ${
            open
              ? "border-[#D31027] bg-[#D31027] text-white"
              : "border-[#0D0D0D]/25 text-[#0D0D0D] hover:border-[#D31027] hover:text-[#D31027]"
          }`}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="h-[2px] w-full bg-[#0D0D0D]/8">
        <div className="h-full origin-left bg-[#D31027]" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[66px] bottom-0 z-50 flex flex-col justify-between bg-[#D31027] px-6 py-8 text-white lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col divide-y divide-white/20 border-y border-white/20">
              {NAV_LINKS.map((link, idx) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[58px] items-center justify-between font-iron text-4xl uppercase tracking-[0.02em] transition-opacity ${
                      isActive ? "text-white" : "text-white/80 hover:text-white"
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs tracking-[0.2em] text-white/75">
                    {String(idx).padStart(2, "0")}
                  </span>
                </NavLink>
              ))}
            </div>
            <div className="flex items-center justify-between pt-6 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">
              <span>{ATHLETE.handle}</span>
              <span>{ATHLETE.arc}</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
