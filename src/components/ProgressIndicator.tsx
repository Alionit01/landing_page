import { motion } from "framer-motion";

interface Props {
  sections: { id: string; label: string }[];
  active: number;
  onJump: (i: number) => void;
}

export function ProgressIndicator({ sections, active, onJump }: Props) {
  return (
    <nav
      aria-label="Section progress"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 md:block"
    >
      <ul className="flex flex-col gap-5">
        {sections.map((s, i) => {
          const isActive = i === active;
          return (
            <li key={s.id}>
              <button
                onClick={() => onJump(i)}
                className="group flex items-center gap-3 text-left"
                aria-label={`Go to ${s.label}`}
                aria-current={isActive ? "true" : undefined}
              >
                <motion.span
                  animate={{ width: isActive ? 28 : 14 }}
                  transition={{ duration: 0.25 }}
                  className={`h-px ${isActive ? "bg-foreground" : "bg-muted-foreground/40"}`}
                />
                <span
                  className={`font-mono text-xs tabular-nums transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground/60 group-hover:text-muted-foreground"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
