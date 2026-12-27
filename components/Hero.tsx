"use client";

import { useState } from "react";
import { Archivo } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

// Drop photos into /public/hero/. A missing photo falls back to the navy gradient.
const slides = [
  {
    label: "Power line carrier",
    text: "Data, voice and teleprotection over high-voltage lines.",
    image: "/hero/plc.jpg",
  },
  {
    label: "Telecoms",
    text: "Microwave radio and SDH installation and servicing.",
    image: "/hero/telecoms.jpg",
  },
  {
    label: "Inverters",
    text: "Grid and off-grid systems, supplied, installed and serviced.",
    image: "/hero/inverter.jpg",
  },
  {
    label: "Automation and security",
    text: "Home automation, vehicle immobilizers and trackers.",
    image: "/hero/automation.jpg",
  },
];

const css = `
@keyframes sg-zoom { from { transform: scale(1) } to { transform: scale(1.12) } }
@keyframes sg-rise { from { transform: translateY(105%) } to { transform: translateY(0) } }
@keyframes sg-signal { from { stroke-dashoffset: 1000 } to { stroke-dashoffset: 0 } }
@keyframes sg-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.sg-zoom { animation: sg-zoom 9s ease-out both }
.sg-rise { animation: sg-rise .9s cubic-bezier(.2,.8,.2,1) both }
.sg-signal { stroke-dasharray: 60 940; animation: sg-signal 4s linear infinite }
.sg-fill { transform-origin: left; animation: sg-fill 7s linear both }
@media (prefers-reduced-motion: reduce) {
  .sg-zoom, .sg-rise, .sg-fill { animation: none }
  .sg-signal { display: none }
}
`;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <section
      className={`${archivo.className} relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#071A2F] text-white`}
    >
      <style>{css}</style>

      {/* Background carousel */}
      {slides.map((s, i) => (
        <div
          key={s.label}
          aria-hidden
          className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <div
            className={`h-full w-full bg-cover bg-center ${i === active ? "sg-zoom" : ""}`}
            style={{
              backgroundImage: `url(${s.image}), linear-gradient(135deg, #12385F, #071A2F 70%)`,
            }}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071A2F] via-[#071A2F]/75 to-[#071A2F]/30" />

      {/* Power line with a travelling signal */}
      <svg
        aria-hidden
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-[12%] h-40 w-full"
        fill="none"
      >
        {[40, 80].map((y, i) => {
          const d = `M0 ${y} Q360 ${y + 90} 720 ${y} T1440 ${y}`;
          return (
            <g key={y}>
              <path d={d} stroke="#9FB4CC" strokeOpacity=".3" />
              <path
                d={d}
                pathLength={1000}
                className="sg-signal"
                style={{ animationDelay: `${i * -2}s` }}
                stroke="#E0A93B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>

      <div className="w-full px-6 pt-32 pb-10 mx-auto max-w-7xl lg:px-10">
        <h1
          className="max-w-5xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ fontStretch: "118%" }}
        >
          {["Engineering that keeps", "power and signal moving."].map(
            (line, i) => (
              <span key={line} className="block pb-1 overflow-hidden">
                <span
                  className="block sg-rise"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  {line}
                </span>
              </span>
            ),
          )}
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#C9D6E5]">
          Stonegold Engineering installs and maintains communication, power and
          automation systems.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          <a
            href="#contact"
            className="bg-[#E0A93B] px-7 py-4 font-bold text-[#071A2F] transition hover:bg-[#F2C15C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Request a quote
          </a>
          <a
            href="#projects"
            className="py-4 font-bold transition border border-white/40 px-7 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            See our projects
          </a>
        </div>

        {/* Slide controls: the progress bar drives autoplay */}
        <div className="grid grid-cols-4 gap-3 mt-14 sm:gap-6">
          {slides.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActive(i)}
              aria-label={`Show ${s.label}`}
              aria-current={i === active}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E0A93B]"
            >
              <span className="block h-[3px] bg-white/20">
                {i === active && (
                  <span
                    className="sg-fill block h-full bg-[#E0A93B]"
                    style={{
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={() => setActive((i + 1) % slides.length)}
                  />
                )}
              </span>
              <span
                className={`mt-3 hidden font-bold sm:block ${i === active ? "text-white" : "text-white/60"}`}
              >
                {s.label}
              </span>
              <span className="mt-1 hidden text-sm text-[#9FB4CC] lg:block">
                {s.text}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 mt-4">
          <p className="text-sm text-[#C9D6E5] sm:hidden">
            {slides[active].label}
          </p>
          <button
            onClick={() => setPaused(!paused)}
            className="ml-auto text-sm underline text-white/70 underline-offset-4 hover:text-white"
          >
            {paused ? "Play slides" : "Pause slides"}
          </button>
        </div>
      </div>
    </section>
  );
}
