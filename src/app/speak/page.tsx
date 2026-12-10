import SpeakerApplicationForm from "@/components/SpeakerApplicationForm";

export const metadata = { title: "Speak on My DevOps Journey | Bravo Digitals", description: "Apply to share your DevOps journey on the Bravo Digitals podcast." };

export default function SpeakPage() {
  return (
    <main>
      <section className="brand-grid bg-[#07111f] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#35d4c5]">Call for speakers</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold tracking-[-.06em] sm:text-6xl">Share your DevOps journey.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">My DevOps Journey is for practical stories, not perfect ones. Tell us about a difficult decision, an incident that changed you, a team habit that helped, or the path that brought you into the work.</p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[.72fr_1.28fr]">
          <aside>
            <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#126f83]">What we are looking for</p>
            <ul className="mt-6 grid gap-4 leading-7 text-slate-700">
              <li><b className="text-[#10233f]">Real moments:</b> the turning points behind the technical work.</li>
              <li><b className="text-[#10233f]">Useful context:</b> challenges, trade-offs, and what you learned.</li>
              <li><b className="text-[#10233f]">Many paths:</b> operations, cloud, platform engineering, security, SRE, and adjacent roles.</li>
            </ul>
          </aside>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(16,35,63,.08)] sm:p-9">
            <h2 className="text-3xl font-extrabold tracking-[-.04em] text-[#10233f]">Speaker application</h2>
            <p className="mt-3 leading-7 text-slate-600">Applications are reviewed through the Ewuji John Admin Portal. We will contact you using the email you provide.</p>
            <SpeakerApplicationForm />
          </div>
        </div>
      </section>
    </main>
  );
}
