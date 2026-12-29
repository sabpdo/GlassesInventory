"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SEEN_KEY = "glasses-inventory-welcome-seen-v1";

/* Drawn icons only, no emoji. */
function GlassesMark({ className = "h-8 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 24" fill="none" stroke="currentColor" strokeWidth="2.4" className={className} aria-hidden="true">
      <rect x="2" y="6" width="20" height="14" rx="6" />
      <rect x="34" y="6" width="20" height="14" rx="6" />
      <path d="M22 10c2-2.4 10-2.4 12 0M2 9 0 5M54 9l2-4" strokeLinecap="round" />
    </svg>
  );
}

function Barcode({ className = "h-14 w-36" }: { className?: string }) {
  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3];
  let x = 0;
  return (
    <svg viewBox="0 0 120 48" className={className} aria-hidden="true">
      {bars.map((w, i) => {
        const bx = x;
        x += w + 2.4;
        return <rect key={i} x={bx} y="2" width={w} height="40" rx="1" fill="currentColor" />;
      })}
    </svg>
  );
}

const sampleRows = [
  { name: "Ray-Ban RB5154 Clubmaster", meta: "Black · 51", qty: 6, tone: "bg-emerald-100 text-emerald-800" },
  { name: "Oakley OX8046 Airdrop", meta: "Satin Black · 53", qty: 3, tone: "bg-emerald-100 text-emerald-800" },
  { name: "Persol PO3007V", meta: "Havana · 50", qty: 1, tone: "bg-amber-100 text-amber-800" },
];

function SampleTag() {
  return (
    <span className="absolute -bottom-6 right-1 text-[11px] font-medium text-slate-400">
      Sample data
    </span>
  );
}

function Visual({ index }: { index: number }) {
  const shell =
    "relative mx-auto w-full max-w-md rounded-2xl bg-white shadow-xl ring-1 ring-slate-200";
  if (index === 0)
    return (
      <div className={shell}>
        <SampleTag />
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <span className="font-semibold text-slate-900">Inventory</span>
          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">128 in stock</span>
        </div>
        <ul className="divide-y divide-slate-100">
          {sampleRows.map((r) => (
            <li key={r.name} className="flex items-center gap-3 px-5 py-3.5">
              <span className="text-slate-700"><GlassesMark className="h-5 w-10" /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-slate-900">{r.name}</span>
                <span className="block text-xs text-slate-500">{r.meta}</span>
              </span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.tone}`}>{r.qty} in stock</span>
            </li>
          ))}
        </ul>
      </div>
    );
  if (index === 1)
    return (
      <div className={`${shell} px-6 py-8 text-center`}>
        <SampleTag />
        <div className="relative mx-auto w-fit rounded-xl border-2 border-dashed border-brand-500 px-8 py-6 text-slate-900">
          <Barcode />
          <span className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 rounded bg-red-500/80" aria-hidden="true" />
        </div>
        <p className="mt-5 text-sm font-medium text-slate-900">Point the camera at a barcode</p>
        <p className="mt-1 text-sm text-slate-500">Added to stock, or marked sold, in one scan.</p>
        <p className="mx-auto mt-4 w-fit rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
          No scanner handy? Pair your phone with a code.
        </p>
      </div>
    );
  if (index === 2)
    return (
      <div className={`${shell} p-5`}>
        <SampleTag />
        <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2.5 text-sm text-slate-500">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          Search by model, color, or barcode
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
          {["All manufacturers", "Black", "Low stock"].map((chip, i) => (
            <span key={chip} className={`rounded-full px-3 py-1.5 ring-1 ${i === 2 ? "bg-amber-50 text-amber-800 ring-amber-200" : "bg-white text-slate-700 ring-slate-200"}`}>
              {chip}
            </span>
          ))}
        </div>
        <ul className="mt-4 space-y-2">
          {sampleRows.map((r) => (
            <li key={r.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm">
              <span className="truncate font-medium text-slate-800">{r.name}</span>
              <span className="ml-3 shrink-0 text-slate-500">{r.qty} left</span>
            </li>
          ))}
        </ul>
      </div>
    );
  if (index === 3)
    return (
      <div className={`${shell} p-6`}>
        <SampleTag />
        <span className="text-slate-800"><GlassesMark className="h-9 w-20" /></span>
        <p className="mt-3 text-lg font-semibold text-slate-900">Persol PO3007V</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          {[
            ["Color", "Havana"], ["Size", "50"],
            ["Cost", "$142.00"], ["Retail", "$310.00"],
            ["Quantity", "1 in stock"], ["Barcode", "8056597…"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-wide text-slate-400">{k}</dt>
              <dd className="mt-0.5 font-medium text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">Low stock — consider reordering.</p>
      </div>
    );
  if (index === 4) {
    const bars = [38, 55, 44, 72, 60, 88, 66];
    return (
      <div className={`${shell} p-6`}>
        <SampleTag />
        <div className="flex items-baseline justify-between">
          <p className="font-semibold text-slate-900">Sold per day</p>
          <p className="text-sm text-slate-500">This month</p>
        </div>
        <div className="mt-5 flex h-32 items-end gap-2.5" aria-hidden="true">
          {bars.map((h, i) => (
            <div key={i} className={`flex-1 rounded-t-md ${i === 5 ? "bg-brand-600" : "bg-brand-100"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
          {[["In stock now", "128"], ["Sold", "23"], ["Added", "31"]].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-slate-50 px-2 py-3">
              <p className="text-lg font-semibold text-slate-900">{v}</p>
              <p className="text-xs text-slate-500">{k}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-slate-500">Export sales to a spreadsheet any time.</p>
      </div>
    );
  }
  return (
    <div className={`${shell} p-6`}>
      <SampleTag />
      <p className="font-semibold text-slate-900">Your office</p>
      <ul className="mt-4 space-y-3 text-sm">
        {[
          ["Admin", "Adds team members and manages the office"],
          ["Staff", "Scan, search, and mark frames sold"],
          ["Your stock", "Only your office sees its inventory"],
        ].map(([k, v]) => (
          <li key={k} className="flex gap-3 rounded-lg bg-slate-50 px-4 py-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span><span className="font-medium text-slate-900">{k}. </span><span className="text-slate-600">{v}.</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const PAGES = [
  {
    title: "What is Glasses Inventory?",
    body: "A simple way for an optical office to keep track of its frames. Scan glasses in, scan them out when they sell, and always know what is on the shelf.",
  },
  {
    title: "Scan to add, scan to sell",
    body: "Use the camera on a computer or phone to read a frame's barcode. New stock goes straight into inventory, and a sold pair comes straight out. No barcode? Add it by hand.",
  },
  {
    title: "Find any frame fast",
    body: "Search by model, color, or barcode, and filter by manufacturer. Stock counts update as you scan, and low stock is flagged before you run out.",
  },
  {
    title: "Every frame, with its details",
    body: "Each style keeps its color, size, cost, retail price, and quantity together, so anyone on the team can answer a question without digging through boxes.",
  },
  {
    title: "See how the office is doing",
    body: "Run stats to see what sold, what was added, and how stock is moving over time. Export sales when you need them in a spreadsheet.",
  },
  {
    title: "Your office, your team",
    body: "Register your office to start with an empty inventory of your own, then invite your team. Each office's stock stays separate and private.",
  },
];

export function WelcomeTour() {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const touchX = useRef<number | null>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(SEEN_KEY)) setOpen(true);
    } catch {
      /* storage unavailable: stay closed rather than block sign-in */
    }
  }, []);

  const close = useCallback(() => {
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch { /* ignore */ }
    setOpen(false);
    setPage(0);
  }, []);

  const last = page === PAGES.length - 1;

  useEffect(() => {
    if (!open) return;
    nextRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setPage((p) => Math.min(p + 1, PAGES.length - 1));
      if (e.key === "ArrowLeft") setPage((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        onClick={() => { setPage(0); setOpen(true); }}
        className="mt-4 w-full text-center text-sm font-medium text-brand-700 hover:underline"
      >
        See how it works
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="What Glasses Inventory is and what it does"
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-50"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (dx < -48) setPage((p) => Math.min(p + 1, PAGES.length - 1));
            if (dx > 48) setPage((p) => Math.max(p - 1, 0));
          }}
        >
          <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col px-5 py-6 sm:px-8">
            <header className="flex items-center justify-between">
              <span className="flex items-center gap-2.5 font-semibold text-slate-900">
                <span className="text-brand-700"><GlassesMark className="h-6 w-12" /></span>
                Glasses Inventory
              </span>
              <button
                type="button"
                onClick={close}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                Skip
              </button>
            </header>

            <div className="flex gap-1.5 pt-6" aria-hidden="true">
              {PAGES.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i <= page ? "bg-brand-600" : "bg-slate-200"}`}
                />
              ))}
            </div>

            <div key={page} className="grid flex-1 items-center gap-10 py-10 md:grid-cols-2 md:gap-14">
              <div className="order-2 md:order-1">
                <p className="text-sm font-medium text-brand-700">
                  {page + 1} of {PAGES.length}
                </p>
                <h2 className="mt-2 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
                  {PAGES[page].title}
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                  {PAGES[page].body}
                </p>
              </div>
              <div className="order-1 md:order-2">
                <Visual index={page} />
              </div>
            </div>

            <footer className="flex items-center justify-between gap-3 pb-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(p - 1, 0))}
                disabled={page === 0}
                className="btn-secondary min-h-[44px] disabled:invisible"
              >
                Back
              </button>
              <div className="hidden gap-2 sm:flex">
                {PAGES.map((p, i) => (
                  <button
                    key={p.title}
                    type="button"
                    aria-label={`Go to page ${i + 1}: ${p.title}`}
                    aria-current={i === page}
                    onClick={() => setPage(i)}
                    className="flex h-11 w-6 items-center justify-center focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-full"
                  >
                    <span className={`h-2.5 w-2.5 rounded-full transition ${i === page ? "bg-brand-600" : "bg-slate-300"}`} />
                  </button>
                ))}
              </div>
              {last ? (
                <div className="flex gap-2">
                  <a href="/register" onClick={close} className="btn-secondary min-h-[44px]">
                    Register your office
                  </a>
                  <button ref={nextRef} type="button" onClick={close} className="btn-primary min-h-[44px]">
                    Sign in
                  </button>
                </div>
              ) : (
                <button
                  ref={nextRef}
                  type="button"
                  onClick={() => setPage((p) => Math.min(p + 1, PAGES.length - 1))}
                  className="btn-primary min-h-[44px] px-6"
                >
                  Next
                </button>
              )}
            </footer>
          </div>
        </div>
      ) : null}
    </>
  );
}
