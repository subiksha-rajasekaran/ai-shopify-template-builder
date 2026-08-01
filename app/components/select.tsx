export function TemplateSelect() {
  return (
    <div className="max-w-sm space-y-2 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <label htmlFor="template-select" className="block text-sm font-semibold text-slate-900">
        Choose a template
      </label>
      <div className="relative">
        <select
          id="template-select"
          defaultValue="landing"
          className="w-full appearance-none rounded-md border border-gray-300 bg-white px-4 py-3 pr-10 text-sm text-slate-900 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
        >
          <option value="landing">Landing page</option>
          <option value="home">Home page</option>
          <option value="product">Product page</option>
          <option value="collection">Collection page</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M6 8l4 4 4-4" />
          </svg>
        </div>
      </div>
    </div>
  );
}
