export default function RouteLoader() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-purple-200/40 border-t-yellow-300" />
        <h1 className="text-2xl font-bold text-white">Checking your access</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          StudentNest is validating your LSU login so the protected pages stay
          student-only.
        </p>
      </div>
    </div>
  );
}
