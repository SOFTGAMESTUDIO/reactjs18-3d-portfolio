import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../../constants/styles";
import { navLinks } from "../../constants";
import { logo, menu, close } from "../../assets";
import { config } from "../../constants/config";

type TNavbarProps = {
  activeSection: string | null;
  onSelectSection: (sectionId: string) => void;
};

const Navbar = ({ activeSection, onSelectSection }: TNavbarProps) => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!toggle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setToggle(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  const handleNavClick = (id: string) => {
    setToggle(false);
    onSelectSection(id);
  };

  return (
    <nav
      aria-label="Primary navigation"
      className={`${
        styles.paddingX
      } fixed top-0 z-30 flex w-full items-center border-b py-3 transition-colors duration-150 ${
        scrolled
          ? "border-outline-warm/45 bg-primary/95 backdrop-blur-md"
          : "border-outline-warm/20 bg-primary/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img
            src={logo}
            alt={`${config.html.brandName} monogram`}
            className="h-7 w-7 object-contain"
          />
          <span className="font-serif text-[19px] font-semibold tracking-tight text-cream">
            {config.html.brandName}
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex list-none flex-row items-center gap-6">
            {navLinks.map((nav, idx) => {
              const isActive = activeSection === nav.id;
              return (
                <li key={nav.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(nav.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-150 ${
                      isActive
                        ? "text-gold"
                        : "text-cream-muted hover:text-cream"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-secondary">
                      0{idx + 1}
                    </span>
                    <span>{nav.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {config.links.resume && (
            <a
              href={config.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-outline-warm/70 bg-surface-low px-3 py-1 font-mono text-[11.5px] font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold"
            >
              Resume
            </a>
          )}
        </div>

        <div className="flex items-center justify-end md:hidden">
          <button
            type="button"
            aria-expanded={toggle}
            aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-outline-warm/60 bg-surface-low text-cream"
            onClick={() => setToggle((prev) => !prev)}
          >
            <img
              src={toggle ? close : menu}
              alt=""
              className="h-5 w-5 object-contain"
            />
          </button>

          {toggle && (
            <div className="absolute right-4 top-[58px] z-30 w-[min(230px,calc(100vw-2rem))] rounded-md border border-outline-warm/50 bg-surface-low p-2 shadow-card">
              <ul className="flex list-none flex-col">
                {navLinks.map((nav, idx) => {
                  const isActive = activeSection === nav.id;
                  return (
                    <li key={nav.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(nav.id)}
                        className={`flex min-h-[42px] w-full items-center gap-2.5 rounded px-3 text-left text-[14px] font-medium transition-colors hover:bg-surface-high ${
                          isActive ? "text-gold" : "text-cream-muted"
                        }`}
                      >
                        <span className="font-mono text-[10.5px] text-secondary">
                          L0{idx + 1}
                        </span>
                        <span>{nav.title}</span>
                      </button>
                    </li>
                  );
                })}
                {config.links.resume && (
                  <li className="mt-1 border-t border-outline-warm/35 pt-1">
                    <a
                      href={config.links.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setToggle(false)}
                      className="flex min-h-[42px] items-center rounded px-3 font-mono text-[12px] text-teal hover:bg-surface-high"
                    >
                      Resume
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
