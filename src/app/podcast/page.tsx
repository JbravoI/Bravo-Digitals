import Link from "next/link";

export const metadata = { title: "My DevOps Journey | Bravo Digitals", description: "A Bravo Digitals podcast about the people behind reliable systems." };

export default function PodcastPage() {
  return (
    <main>
      <section className="brand-grid bg-[#126f83] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#baf5ed]">DevOps Podcast</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold tracking-[-.06em] sm:text-6xl">My DevOps Journey.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#dff5f2]">The stories behind the systems: career shifts, difficult incidents, practical habits, and the choices that made engineers better at the work.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://www.youtube.com/channel/UCq4JpNQEjH2g0i8PKpiUgQg" target="_blank" rel="noreferrer" className="inline-block rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#126f83]">Visit Bravo Digitals on YouTube</a>
            <Link href="/speak" className="inline-block rounded-full border border-[#baf5ed] px-6 py-3.5 text-sm font-extrabold text-white">Apply to share your journey</Link>
          </div>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#126f83]">Launching December 2026 · YouTube</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-.05em] text-[#10233f] sm:text-5xl">Useful conversations, without the highlight reel.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[["The beginning", "How did you find the work, and what did you have to unlearn?"], ["The hard part", "What decision, outage, or project changed the way you operate?"], ["The next step", "What would you tell the engineer taking the same path today?"]].map(([title, body], index) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_18px_50px_rgba(16,35,63,.06)]">
                <p className="text-sm font-extrabold text-[#126f83]">0{index + 1}</p>
                <h3 className="mt-8 text-2xl font-extrabold tracking-[-.04em] text-[#10233f]">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
          <a href="https://www.youtube.com/channel/UCq4JpNQEjH2g0i8PKpiUgQg" target="_blank" rel="noreferrer" className="mt-10 inline-block rounded-full bg-[#10233f] px-6 py-3.5 text-sm font-extrabold text-white">Subscribe on YouTube</a>
        </div>
      </section>
    </main>
  );
}
