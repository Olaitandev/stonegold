import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import StonegoldHero from "@/components/stonegold-hero";
import type { ComponentType } from "react";
import LogoLoop from "@/components/LogoLoop";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import LeadEngineer from "@/components/LeadEngineer";
import Footer from "@/components/Footer";

const Loop = LogoLoop as unknown as ComponentType<Record<string, unknown>>;

const techLogos = [
  {
    node: <SiReact />,
    title: "React",
    href: "https://react.dev",
    hoverColor: "#61dafb",
  },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  {
    node: <SiTypescript />,
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
    hoverColor: "#3178c6",
  },
  {
    node: <SiTailwindcss />,
    title: "Tailwind CSS",
    href: "https://tailwindcss.com",
    hoverColor: "#38bdf8",
  },
];

const imageLogos = [
  {
    src: "/itel.png",
    alt: "Company 1",
    href: "https://company1.com",
  },
  {
    src: "/taico.webp",
    alt: "Company 2",
    href: "https://company2.com",
  },
  {
    src: "/tcn.jpeg",
    alt: "Company 3",
    href: "https://company3.com",
  },
  {
    src: "/felicity.webp",
    alt: "Company 4",
    href: "https://company4.com",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 font-sans bg-[#F4F3EE] text-[#0F1B2D]">
      <div>
        <Nav />
      </div>
      {/* <Hero /> */}
      <StonegoldHero />
      <div className="flex flex-col items-center justify-center gap-8 px-6 py-4 pt-12 lg:px-8 ">
        <div>
          <h2 className="text-3xl font-bold text-center text-[#0F1B2D]">
            Our Technology Partners
          </h2>
          <p className="mt-2 text-lg text-center text-[#0F1B2D]">
            We collaborate with leading technology providers to deliver
            innovative solutions.
          </p>
        </div>
        <Loop
          logos={imageLogos}
          speed={60}
          direction="left"
          logoHeight={48}
          gap={56}
          hoverSpeed={0}
          scaleOnHover
          ariaLabel="Technology partners"
        />
      </div>
      <Services />
      <Projects />
      <LeadEngineer />
      <Contact />
      <Footer />
    </div>
  );
}
