import { Suspense } from "react";
import { connection } from "next/server";
import BlogListingCards from "@/components/blog/BlogListingCards";
import { getBlogPostSummary, getBlogPosts } from "@/lib/blogs";

export const metadata = {
  title: "SongLume Blog | AI Music Tips & Creative Guides",
  description:
    "Explore AI music creation tips, songwriting ideas, and creative guides from SongLume.",
};

function BlogLoading() {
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

function BlogMessage({ children, isError = false }) {
  return (
    <div
      className={`rounded-3xl border bg-[#1E1E1E] px-6 py-12 text-center shadow-sm sm:px-10 ${
        isError ? "border-red-500/40" : "border-white/10"
      }`}
      role={isError ? "alert" : undefined}
    >
      <p className="text-xl font-bold text-white">
        {isError ? "Articles are temporarily unavailable" : "More to explore"}
      </p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-white/75">
        {children}
      </p>
    </div>
  );
}

async function BlogListing() {
  await connection();

  let posts;
  try {
    posts = (await getBlogPosts()).map(getBlogPostSummary);
  } catch (error) {
    console.error("Could not load the SongLume blog:", error);
    return (
      <main className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14">
        <div className="mycontainer">
          <BlogMessage isError>
            Please try again later. Articles are temporarily unavailable.
          </BlogMessage>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14">
      <div className="mycontainer min-w-0">
        <header className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B77AFF]">
            SongLume Blog
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Ideas to inspire your next track
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
            Discover AI music tips, songwriting ideas, and creative guides to
            help bring your next sound to life.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 sm:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-lg font-bold text-white">
              Latest articles
            </h2>
            <span className="text-sm text-white/60">
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </span>
          </div>
          {posts.length ? (
            <BlogListingCards posts={posts} />
          ) : (
            <BlogMessage>
              New articles are coming soon. Check back for AI music tips and
              creative inspiration.
            </BlogMessage>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
