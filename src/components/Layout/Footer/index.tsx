import Link from "next/link";
import Logo from "../Header/Logo";

export default function Footer() {
  return (
    <footer className="bg-[#07111f] py-12 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_.7fr]">
        <div>
          <div className="[&_span:first-child]:text-[#35d4c5] [&_span:last-child]:text-white"><Logo /></div>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-400">Practical DevOps learning and honest engineering conversations, shared openly.</p>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[.16em] text-white">Explore</h2>
          <div className="mt-4 grid gap-3 text-sm font-bold">
            <Link href="/training" className="hover:text-[#35d4c5]">DevOps Training</Link>
            <Link href="/podcast" className="hover:text-[#35d4c5]">My DevOps Journey</Link>
            <Link href="/speak" className="hover:text-[#35d4c5]">Call for speakers</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-slate-700 px-5 pt-6 text-sm text-slate-500">© {new Date().getFullYear()} Bravo Digitals. Free learning, built for practice.</div>
    </footer>
  );
}
