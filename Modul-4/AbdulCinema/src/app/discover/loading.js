export default function Loading() {
  return (
    <main className="min-h-screen bg-[#08090d] px-5 py-12 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 h-8 w-72 animate-pulse rounded bg-white/10" />
        <div className="mb-3 h-4 w-96 max-w-full animate-pulse rounded bg-white/10" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-white/10">
              <div className="h-52 animate-pulse bg-white/10" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-3/4 animate-pulse rounded bg-white/10" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-white/10" />
                <div className="h-16 animate-pulse rounded bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
