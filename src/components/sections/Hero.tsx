import { styles } from "../../constants/styles";
import { config } from "../../constants/config";

type THeroProps = {
  onOpenSection: (sectionId: string) => void;
};

const Hero = ({ onOpenSection }: THeroProps) => {
  return (
    <section className="relative mx-auto flex min-h-[78vh] w-full items-center border-b border-outline-warm/25 lg:min-h-[86vh]">
      {/* Optional real hero photo from .env (VITE_HERO_IMAGE_URL) */}
      {config.links.heroImage && (
        <img
          src={config.links.heroImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
        />
      )}

      <div
        className={`relative z-10 mx-auto w-full max-w-6xl ${styles.paddingX} pb-12 pt-28 sm:pb-16 sm:pt-32`}
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            <p className="label-sm text-cream-muted">{config.hero.role}</p>
          </div>

          <h1 className="mt-4 font-serif text-[42px] font-semibold leading-[1.04] tracking-[-0.025em] text-cream xs:text-[52px] sm:text-[64px] lg:text-[76px]">
            {config.hero.name}
          </h1>

          <p className="mt-4 max-w-xl text-[16px] leading-[1.6] text-cream-muted sm:text-[18px]">
            {config.hero.tagline}
          </p>

          <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-secondary">
            Team Manager at {config.html.currentCompany} leading 20+ professionals across operations, quality assurance, client alignment, and data-driven performance.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenSection("operations")}
              className="min-h-[44px] rounded-md bg-gold px-6 py-2.5 text-[14px] font-semibold text-on-gold transition-colors hover:bg-gold-dim"
            >
              Inspect ecosystem
            </button>
            <button
              type="button"
              onClick={() => onOpenSection("connect")}
              className="min-h-[44px] rounded-md border border-outline-warm/70 bg-primary/70 px-6 py-2.5 text-[14px] font-medium text-cream backdrop-blur-sm transition-colors hover:border-gold/60 hover:bg-surface-high"
            >
              Connect
            </button>
          </div>
        </div>

        {/* Optional real profile image from .env (VITE_PROFILE_IMAGE_URL) */}
        {config.links.profileImage && (
          <div className="mt-8 h-28 w-28 overflow-hidden rounded-md border border-outline-warm/60 bg-surface-low sm:mt-10 sm:h-36 sm:w-36 lg:hidden">
            <img
              src={config.links.profileImage}
              alt={config.hero.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Crisp hairline KPI rail */}
        <div className="mt-12 grid max-w-2xl grid-cols-2 border-t border-outline-warm/35 bg-primary/55 backdrop-blur-[2px] sm:mt-14 sm:grid-cols-4">
          {config.hero.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-4 pr-4 ${
                idx % 2 === 1 ? "border-l border-outline-warm/25 pl-4" : ""
              } ${
                idx >= 2
                  ? "border-t border-outline-warm/25 sm:border-l sm:border-t-0 sm:pl-4"
                  : ""
              }`}
            >
              <p className="font-mono tabular-nums text-[22px] font-semibold text-gold">
                {metric.value}
              </p>
              <p className="mt-0.5 text-[12px] text-secondary">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-wider text-secondary">
          Scroll to explore the 3D analytics view
        </p>
      </div>
    </section>
  );
};

export default Hero;
