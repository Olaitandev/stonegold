import Link from "next/link";

const links = ["Services", "Projects", "About", "Contact"];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#040D1A] text-[#B8C4D9]">
      <div className="px-6 pt-16 mx-auto max-w-7xl lg:px-8">
        {/* <div className="flex flex-col justify-between gap-10 md:flex-row">
          <p className="max-w-sm text-lg">
            Power line carrier, telecoms, inverters, automation and vehicle
            security.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((label) => (
              <Link
                key={label}
                href={`/#${label.toLowerCase()}`}
                className="font-medium transition hover:text-[#DAA939]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div> */}

        {/* <div className="flex flex-col justify-between gap-3 mt-12 text-sm border-t border-white/10 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Stonegold Engineering</p>
          <a
            href="mailto:stonegoldengineers@gmail.com"
            className="hover:text-white"
          >
            stonegoldengineers@gmail.com
          </a>
        </div> */}

        <p
          aria-hidden
          className="mt-8 select-none whitespace-nowrap bg-gradient-to-b from-[#DAA939] to-transparent bg-clip-text text-center text-[clamp(3rem,15vw,12rem)] font-black leading-[0.85] tracking-tighter text-transparent"
        >
          StoneGold
        </p>
      </div>
    </footer>
  );
}
