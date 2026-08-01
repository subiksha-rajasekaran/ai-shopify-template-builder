export function Alert() {
  return (
    <div className="max-w-xl rounded-3xl border border-[#D1FAE5] bg-[#ECFDF5] p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#166534]">Theme exported successfully!</p>
          <p className="mt-1 text-sm text-[#334155]">Your file is ready to download.</p>
        </div>
      </div>
    </div>
  );
}
