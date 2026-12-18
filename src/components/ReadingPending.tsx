import { Link } from "@tanstack/react-router";
import { ChevronRight, MessageCircle, MoonStar, RotateCw } from "lucide-react";
import { useTranslation } from "react-i18next";

type MeanwhileLink = {
  to: "/today/panchang" | "/today/horoscope" | "/home";
  label: string;
};

/**
 * Shared empty/error card for daily readings that are not ready yet.
 * Offers a retry, a route into Ask, and a short list of things to read meanwhile.
 */
export function ReadingPending({
  title,
  body,
  onRetry,
  retrying = false,
  meanwhile = [],
}: {
  title: string;
  body?: string;
  onRetry: () => void;
  retrying?: boolean;
  meanwhile?: MeanwhileLink[];
}) {
  const { t } = useTranslation();

  return (
    <div className="space-y-7">
      <section
        aria-labelledby="reading-pending-title"
        className="flex flex-col items-center gap-2.5 rounded-[1.25rem] bg-card px-5 pb-5 pt-7 text-center shadow-[var(--as-elevation-1)]"
      >
        <span
          aria-hidden="true"
          className="grid h-16 w-16 place-items-center rounded-full bg-accent/[0.12] text-accent motion-safe:animate-pulse"
        >
          <MoonStar size={30} strokeWidth={1.8} />
        </span>
        <h2
          id="reading-pending-title"
          className="mt-1.5 text-xl font-semibold leading-snug text-foreground"
        >
          {title}
        </h2>
        {body ? (
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground">{body}</p>
        ) : null}
        <div className="mt-2.5 grid w-full grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onRetry}
            disabled={retrying}
            aria-busy={retrying}
            className="tap-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-foreground/[0.08] px-4 text-[0.9375rem] font-semibold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-wait disabled:opacity-70"
          >
            <RotateCw
              size={16}
              aria-hidden="true"
              className={retrying ? "motion-safe:animate-spin" : ""}
            />
            {t("sections.pending.retry")}
          </button>
          <Link
            to="/chat"
            className="tap-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--as-color-action-ask)] px-4 text-[0.9375rem] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <MessageCircle size={16} aria-hidden="true" />
            {t("sections.pending.ask")}
          </Link>
        </div>
      </section>

      {meanwhile.length > 0 ? (
        <div className="space-y-2">
          <p className="px-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground [:lang(hi)_&]:tracking-normal [:lang(mr)_&]:tracking-normal">
            {t("sections.pending.meanwhile")}
          </p>
          <ul className="list-hairline overflow-hidden rounded-[0.875rem] bg-card shadow-[var(--as-elevation-1)]">
            {meanwhile.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="tap-press flex min-h-12 items-center gap-3 px-4 py-2 text-[1.0625rem] text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span className="min-w-0 flex-1">{item.label}</span>
                  <ChevronRight size={16} className="text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
