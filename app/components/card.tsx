export function ProductCard() {
  return (
    <div className="max-w-xs rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="h-20 w-20 rounded-3xl bg-slate-100" />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">Minimal Ceramic Vase</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">Home Decor</p>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">$45.00</p>
              <p className="text-sm text-orange-500">View product</p>
            </div>
            <button
              type="button"
              className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Options"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <circle cx="12" cy="6" r="1" />
                <circle cx="12" cy="12" r="1" />
                <circle cx="12" cy="18" r="1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
