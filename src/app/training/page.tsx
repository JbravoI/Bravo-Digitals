import Link from "next/link";
import { monthOneModules } from "@/lib/month-one-content";

export const metadata = { title: "DevOps Training | Bravo Digitals", description: "Free practical DevOps training from Bravo Digitals." };

export default function TrainingPage() {
  return (
    <main>
      <section className="brand-grid bg-[#07111f] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#35d4c5]">DevOps Training · Free</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold tracking-[-.06em] sm:text-6xl">Start with a governed Azure foundation.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Month 1 brings together Azure organisation, governance, access control, observability, and hybrid connectivity — with the existing course recordings published here for free.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#modules" className="inline-block rounded-full bg-[#35d4c5] px-6 py-3.5 text-sm font-extrabold text-[#07111f]">Watch the lessons</a>
            <a href="https://www.ewujijohn.com/training" target="_blank" rel="noreferrer" className="inline-block rounded-full border border-slate-600 px-6 py-3.5 text-sm font-extrabold text-white transition hover:border-[#35d4c5] hover:text-[#35d4c5]">Register for training</a>
          </div>
        </div>
      </section>

      <section id="modules" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#126f83]">Month 1 · Azure Fundamentals & Governance</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-.05em] text-[#10233f]">Learn the platform before the pipeline.</h2>
          </div>
          <div className="mt-12 grid gap-8">
            {monthOneModules.map((module) => (
              <article key={module.number} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_50px_rgba(16,35,63,.06)]">
                <div className="border-b border-slate-100 p-7 sm:p-9">
                  <p className="text-sm font-extrabold uppercase tracking-[.16em] text-[#126f83]">Module {module.number.toString().padStart(2, "0")}</p>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-[-.04em] text-[#10233f] sm:text-3xl">{module.title}</h3>
                  <p className="mt-4 max-w-3xl leading-7 text-slate-600">{module.outcome}</p>
                </div>
                {module.videos.length ? (
                  <div className="grid gap-px bg-slate-200 md:grid-cols-2 xl:grid-cols-3">
                    {module.videos.map((video) => (
                      <article key={video.youtubeId} className="bg-white p-5">
                        <div className="aspect-video overflow-hidden rounded-xl bg-slate-100">
                          <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`} title={video.title} loading="lazy" allowFullScreen />
                        </div>
                        <h4 className="mt-5 text-lg font-extrabold text-[#10233f]">{video.title}</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{video.description}</p>
                        <a className="mt-4 inline-block text-sm font-extrabold text-[#126f83] hover:underline" href={`https://youtu.be/${video.youtubeId}`} target="_blank" rel="noreferrer">Watch on YouTube</a>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50 p-7 text-slate-600"><span className="font-extrabold text-[#10233f]">Video coming soon.</span> This module is part of the learning path; its approved recording will be added when available.</div>
                )}
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-3xl bg-[#dff5f2] p-8 sm:p-10">
            <p className="text-sm font-extrabold uppercase tracking-[.16em] text-[#126f83]">Keep learning in public</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] text-[#10233f]">Every recording is free to access.</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-700">Use the recordings as a starting point, then bring your own environments, questions, and practical experiments.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href="https://www.ewujijohn.com/training" target="_blank" rel="noreferrer" className="inline-block rounded-full bg-[#10233f] px-5 py-3 text-sm font-extrabold text-white">Register for training</a>
              <Link href="/podcast" className="inline-block rounded-full border border-[#10233f] px-5 py-3 text-sm font-extrabold text-[#10233f]">Explore My DevOps Journey</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
