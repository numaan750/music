import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogCard({ post }) {
  return (
    <article className="h-full overflow-hidden rounded-3xl border border-white/10 bg-[#1E1E1E] shadow-sm transition hover:-translate-y-1 hover:border-[#A557F9]/60 hover:shadow-lg hover:shadow-[#6B15C6]/10">
      <Link
        href={`/blog/${encodeURIComponent(post.slug)}`}
        scroll={false}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A557F9]"
      >
        <div className="p-4">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt || post.title}
              width={post.imageWidth || 1200}
              height={post.imageHeight || 675}
              unoptimized
              sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 30vw"
              className="aspect-[16/9] w-full rounded-2xl object-contain"
            />
          ) : (
            <div
              role="img"
              aria-label={post.imageAlt || post.title}
              className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-gradient-to-br from-[#2A1B3A] to-[#1E1E1E]"
            >
              <span className="line-clamp-2 px-6 text-center text-lg font-bold text-[#D2A8FF] sm:text-xl">
                {post.title}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/60">
            {post.date && (
              <>
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#B77AFF]">
            {post.category}
          </p>
          <h2 className="mt-2 break-words text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#D2A8FF]">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75">
              {post.excerpt}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#B77AFF]">
            Read article
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
