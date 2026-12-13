import { ArrowLeft, ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motifs } from "../data/motifs";
import { useTitle } from "../lib/useTitle";

const filters = [
  { value: "all", label: "All" },
  { value: "synthetic", label: "Synthetic" },
  { value: "photo", label: "Photos" },
] as const;

type Filter = (typeof filters)[number]["value"];

export function MotifExplorer() {
  useTitle("Motif Explorer - Muhamad Irfan Afriyansyah");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return motifs.filter((item) => {
      const matchesKind = filter === "all" || item.kind === filter;
      const matchesTerm =
        !term || item.title.toLowerCase().includes(term) || item.meta.toLowerCase().includes(term);
      return matchesKind && matchesTerm;
    });
  }, [filter, query]);

  const counts = useMemo(
    () => ({
      synthetic: motifs.filter((item) => item.kind === "synthetic").length,
      photo: motifs.filter((item) => item.kind === "photo").length,
    }),
    [],
  );

  const active = openIndex === null ? null : visible[openIndex];

  const close = () => {
    setOpenIndex(null);
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
  };

  useEffect(() => {
    if (openIndex === null) return;
    lastFocus.current = document.activeElement;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenIndex(null);
        if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
      }
      if (event.key === "ArrowRight") {
        setOpenIndex((index) => (index === null ? null : (index + 1) % visible.length));
      }
      if (event.key === "ArrowLeft") {
        setOpenIndex((index) =>
          index === null ? null : (index - 1 + visible.length) % visible.length,
        );
      }
      if (event.key === "Tab") {
        const nodes = Array.from(
          dialogRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [],
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, visible.length]);

  const reset = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <main className="shell py-8 md:py-12">
      <Link to="https://irfandroid.github.io/#work" className="inline-flex items-center gap-2 text-sm text-ink link-quiet">
        <ArrowLeft size={14} weight="regular" />
        Back to work
      </Link>

      <header className="mt-8 border-b border-line pb-8 md:mt-10">
        <p className="meta">Live demo</p>
        <h1 className="mt-3 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] tracking-[-0.035em]">
          Motif Explorer
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          Ten GAN outputs and eight dataset photos from my thesis. Filter, search, and open a motif
          with the keyboard. Arrow keys move, Escape closes.
        </p>
        <p className="meta mt-4">React, TypeScript, Motion</p>
      </header>

      <section aria-label="Motif gallery" className="mt-8">
        <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <label htmlFor="search" className="meta block">
              Search motifs
            </label>
            <div className="mt-2 flex h-11 items-center gap-2 border border-line-strong px-3 md:w-72">
              <MagnifyingGlass size={15} weight="regular" className="text-muted" aria-hidden />
              <input
                id="search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Seed or file name"
                className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div role="group" aria-label="Motif type" className="flex">
              {filters.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={filter === option.value}
                  onClick={() => setFilter(option.value)}
                  className={`h-11 border px-4 text-sm transition-colors duration-150 ease-out ${
                    filter === option.value
                      ? "border-ink bg-ink text-paper"
                      : "border-line-strong text-ink hover:border-ink"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="meta whitespace-nowrap" aria-live="polite">
              {visible.length} of {motifs.length}
            </p>
          </div>
        </div>

        <p className="meta mt-4">
          {counts.synthetic} synthetic, {counts.photo} dataset photos
        </p>

        {visible.length === 0 ? (
          <div className="mt-8 border border-line p-10 text-center">
            <p className="text-base">No motifs match.</p>
            <p className="mt-1 text-sm text-muted">Clear the search or return to all motifs.</p>
            <button type="button" onClick={reset} className="btn btn-secondary mt-5">
              Reset
            </button>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {visible.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group block w-full text-left"
                  aria-label={`Open ${item.title}, ${item.meta}, ${item.kind}`}
                >
                  <div className="aspect-square overflow-hidden border border-line bg-surface">
                    <img
                      src={item.src}
                      alt={`Songket motif ${item.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="text-sm">{item.title}</span>
                    <span className="meta">{item.meta}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {active ? (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 flex flex-col bg-[#0b0d10]/94 p-4 text-[#ecedea] backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.title}, ${active.meta}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-xs">
              {active.title}, {active.meta}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex h-11 w-11 items-center justify-center border border-white/25 transition-colors duration-150 ease-out hover:border-white"
            >
              <X size={16} weight="regular" />
            </button>
          </div>

          <div className="mx-auto flex min-h-0 w-full max-w-[760px] flex-1 items-center justify-center py-4">
            <img
              src={active.src}
              alt={`Songket motif ${active.title}`}
              className="h-auto max-h-full w-[min(70vh,90%)] border border-white/15 object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() =>
                setOpenIndex((index) =>
                  index === null ? null : (index - 1 + visible.length) % visible.length,
                )
              }
              className="inline-flex h-11 items-center gap-2 border border-white/25 px-4 text-sm transition-colors duration-150 ease-out hover:border-white"
            >
              <ArrowLeft size={14} weight="regular" />
              Previous
            </button>
            <p className="font-mono text-xs text-white/60">
              {(openIndex ?? 0) + 1} / {visible.length}
            </p>
            <button
              type="button"
              onClick={() =>
                setOpenIndex((index) => (index === null ? null : (index + 1) % visible.length))
              }
              className="inline-flex h-11 items-center gap-2 border border-white/25 px-4 text-sm transition-colors duration-150 ease-out hover:border-white"
            >
              Next
              <ArrowRight size={14} weight="regular" />
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
