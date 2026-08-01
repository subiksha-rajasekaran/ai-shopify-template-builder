export function FormInput() {
  return (
    <div className="max-w-sm space-y-3 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
      <label htmlFor="page-name" className="block text-sm font-semibold text-slate-900">
        Label
      </label>
      <input
        id="page-name"
        type="text"
        placeholder="Enter page name"
        className="w-full rounded-md border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
      />
      <p className="text-sm text-slate-500">Helper text goes here.</p>
    </div>
  );
}
