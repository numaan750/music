export default function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="mt-4 h-10 w-3/4 rounded bg-white/10 sm:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-white/10" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-white/10" />
        </header>
        <section aria-label="Loading article cards" className="mt-10 sm:mt-14">
          <div className="mb-5 h-7 w-40 animate-pulse rounded bg-white/10" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-3xl border border-white/10 bg-[#1E1E1E] p-4"
              >
                <div className="aspect-[16/9] rounded-2xl bg-white/5" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-white/10" />
                  <div className="mt-4 h-3 w-24 rounded bg-white/10" />
                  <div className="mt-3 h-6 w-full rounded bg-white/10" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-white/10" />
                  <div className="mt-4 h-4 w-full rounded bg-white/10" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-white/10" />
                  <div className="mt-5 h-4 w-28 rounded bg-white/10" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
