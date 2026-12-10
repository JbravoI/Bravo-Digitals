import Link from "next/link";

const Logo: React.FC = () => {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Bravo Digitals home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#35d4c5] text-lg font-extrabold text-[#07111f] shadow-[0_10px_24px_rgba(53,212,197,.24)] transition-transform group-hover:-rotate-6">B</span>
      <span className="leading-none">
        <span className="block text-base font-extrabold tracking-[-.04em] text-[#10233f]">BRAVO</span>
        <span className="block text-[10px] font-bold tracking-[.22em] text-[#3674c9]">DIGITALS</span>
      </span>
    </Link>
  );
};

export default Logo;
