"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Photos go in /public/projects/<slug>/1.jpg, 2.jpg, 3.jpg
const projects = [
  {
    slug: "iisn-ife",
    place: "IISN · Ife, Osun State",
    title: "Power line carrier for telecoms and teleprotection",
    text: "PLC delivering data and voice communication plus teleprotection at Ife Iron and Steel Company.",
    service: "PLC installation",
  },
  {
    slug: "tcn-microwave",
    place: "TCN · Oshogbo and Ilesha",
    title: "Microwave radio installation",
    text: "Installation of microwave radio for the Transmission Company of Nigeria at Oshogbo and Ilesha.",
    service: "Telecommunications equipment",
  },
  {
    slug: "tcn-sdh",
    place: "TCN · Oshogbo, Ibadan and Lagos",
    title: "SDH installation and maintenance",
    text: "SDH installation and maintenance on TCN infrastructure between Oshogbo, Ibadan and Lagos.",
    service: "Telecommunications equipment",
  },
];

type Project = (typeof projects)[number];

const bg = (slug: string, n: number) => ({
  backgroundImage: `url(/projects/${slug}/${n}.jpg), linear-gradient(135deg, #24365A, #16223A)`,
});

function Slide({ project, active }: { project: Project; active: boolean }) {
  const [photo, setPhoto] = useState(1);

  return (
    <article
      inert={!active}
      className="grid w-full shrink-0 gap-8 lg:grid-cols-[2fr_1fr] lg:gap-12"
    >
      <div>
        <div
          role="img"
          aria-label={`${project.title}, photo ${photo}`}
          className="aspect-[16/10] rounded-2xl bg-cover bg-center"
          style={bg(project.slug, photo)}
        />
        <div className="grid grid-cols-3 gap-3 mt-3">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPhoto(n)}
              aria-label={`Show photo ${n}`}
              aria-pressed={n === photo}
              className={`aspect-[16/9] rounded-xl bg-cover bg-center transition ${n === photo ? "ring-2 ring-inset ring-[#DAA939]" : "opacity-60 hover:opacity-100"}`}
              style={bg(project.slug, n)}
            />
          ))}
        </div>
      </div>

      <div
        className={`transition duration-700 delay-200 motion-reduce:transition-none ${active ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
      >
        <p className="font-bold text-[#DAA939]">{project.place}</p>
        <h3 className="mt-4 text-3xl font-bold leading-tight">
          {project.title}
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-[#B8C4D9]">
          {project.text}
        </p>
        <p className="mt-6 border-t border-white/15 pt-6 text-[#B8C4D9]">
          Service: {project.service}
        </p>
      </div>
    </article>
  );
}

const arrow =
  "grid size-14 place-items-center border border-white/40 transition hover:border-[#DAA939] hover:bg-[#DAA939] hover:text-[#111A2C]";

export default function Projects() {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const go = (step: number) =>
    setIndex((i) => (i + step + projects.length) % projects.length);

  return (
    <section
      id="projects"
      aria-roledescription="carousel"
      aria-label="Past projects"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      className="overflow-hidden bg-[#111A2C] py-20 text-white lg:py-28"
    >
      <div className="px-6 mx-auto max-w-7xl lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#DAA939]">
              Track record
            </p>
            <h2 className="max-w-2xl mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Work delivered on Nigeria&rsquo;s power and telecom networks
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="tabular-nums text-[#B8C4D9]" aria-live="polite">
              {index + 1} / {projects.length}
            </p>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className={arrow}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className={arrow}
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <div
          className="mt-12 overflow-hidden"
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const moved = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
          }}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {projects.map((project, i) => (
              <Slide
                key={project.slug}
                project={project}
                active={i === index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
