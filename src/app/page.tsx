import Link from "next/link";

const offers = [
  { id: "training", label: "01 · Learn", title: "DevOps Training", body: "Free, practical learning paths that build from cloud fundamentals to reliable delivery.", action: "Explore training", available: true },
  { id: "podcast", label: "02 · Listen", title: "My DevOps Journey", body: "Conversations with people doing the work: honest decisions, lessons, and turning points.", action: "Discover the podcast", available: true },
  { id: "consultation", label: "03 · Coming soon", title: "DevOps Consultation", body: "Focused support for teams improving the way they build, ship, and operate software.", action: "Coming soon", available: false },
];

export default function Home() {
  return (
    <main>
      <section className="brand-grid overflow-hidden bg-[#07111f] py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[.2em] text-[#35d4c5]">Practical DevOps, shared openly</p>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[.98] tracking-[-.06em] text-white sm:text-7xl">Build the confidence to run what you ship.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">Bravo Digitals is a free place to learn DevOps in context — through training, conversations, and work you can take into the real world.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="#training" className="rounded-full bg-[#35d4c5] px-6 py-3.5 text-sm font-extrabold text-[#07111f] transition hover:bg-white">Start learning</Link>
              <Link href="/speak" className="rounded-full border border-slate-600 px-6 py-3.5 text-sm font-extrabold text-white transition hover:border-[#35d4c5] hover:text-[#35d4c5]">Tell your story</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-[#0d1d32]/90 p-7 shadow-2xl">
            <p className="text-sm font-bold uppercase tracking-[.16em] text-slate-400">The focus</p>
            <ul className="mt-6 grid gap-5 text-lg font-bold text-white">
              <li className="border-b border-slate-700 pb-5"><span className="mr-3 text-[#35d4c5]">/</span>Understand the platform beneath the product.</li>
              <li className="border-b border-slate-700 pb-5"><span className="mr-3 text-[#35d4c5]">/</span>Make thoughtful, reliable engineering choices.</li>
              <li><span className="mr-3 text-[#35d4c5]">/</span>Learn with people who have made the journey.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="training" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#126f83]">Free to access</p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-4xl font-extrabold tracking-[-.05em] text-[#10233f] sm:text-5xl">Choose the way you want to grow.</h2>
            <p className="max-w-sm text-base leading-7 text-slate-600">Learning, listening, and eventually tailored support — all anchored in practical DevOps work.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {offers.map((offer) => (
              <article id={offer.id} key={offer.id} className={`rounded-3xl border p-7 ${offer.available ? "border-slate-200 bg-white shadow-[0_18px_50px_rgba(16,35,63,.08)]" : "border-slate-200 bg-slate-100 text-slate-400"}`}>
                <p className={`text-sm font-extrabold uppercase tracking-[.15em] ${offer.available ? "text-[#126f83]" : "text-slate-400"}`}>{offer.label}</p>
                <h3 className="mt-9 text-3xl font-extrabold tracking-[-.04em]">{offer.title}</h3>
                <p className="mt-4 min-h-24 text-base leading-7">{offer.body}</p>
                {offer.available ? <Link href={offer.id === "training" ? "/training" : "/podcast"} className="mt-8 inline-block rounded-full bg-[#10233f] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#126f83]">{offer.action}</Link> : <span className="mt-8 inline-block rounded-full border border-slate-300 px-5 py-3 text-sm font-extrabold">{offer.action}</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="podcast" className="bg-[#dff5f2] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#126f83]">My DevOps Journey</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-.05em] text-[#10233f] sm:text-5xl">The stories behind the systems.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">A podcast for the decisions that rarely make it into a tutorial: what changed, what broke, and what made someone better at the work.</p>
        </div>
      </section>

      <section id="speak" className="bg-[#126f83] py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#baf5ed]">Call for speakers</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-.05em] sm:text-5xl">Your DevOps journey can help someone begin theirs.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#dff5f2]">Speaker applications for My DevOps Journey will open here. The registration workflow and Ewuji John Admin Portal connection are the next build stage.</p>
        </div>
      </section>
    </main>
  );
}
