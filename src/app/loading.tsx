export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center p-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-sm text-slate-500">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900" />
        <span>Loading...</span>
      </div>
    </div>
  );
}
