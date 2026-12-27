"use client";

import { type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

const EMAIL = "stonegoldengineers@gmail.com";
const services = [
  "Power line carrier",
  "Inverters",
  "Trackers",
  "Home automation",
  "Telecoms",
];
const field =
  "mt-2 w-full rounded-xl border border-[#D8D4C8] bg-[#F4F3EE] px-4 py-3 outline-none transition focus:border-[#DAA939] focus:ring-2 focus:ring-[#DAA939]/40";

export default function Contact() {
  // Opens the visitor's email app with the request filled in
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Quote request: ${data.get("service")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="bg-[#071A2F] py-20 text-white lg:py-28"
      style={{
        backgroundImage:
          "radial-gradient(circle at 15% 20%, #163D6B, transparent 45%)",
      }}
    >
      <div className="grid gap-12 px-6 mx-auto max-w-7xl lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#DAA939]">
            Contact
          </p>
          <h2 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">
            Let&rsquo;s power your next project.
          </h2>
          <p className="mt-6 max-w-md text-lg text-[#B8C4D9]">
            Tell us what you need installed, serviced or supplied.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-10 inline-flex max-w-full items-center gap-4 rounded-2xl border border-white/15 p-5 transition hover:border-[#DAA939]"
          >
            <Mail className="shrink-0 text-[#DAA939]" />
            <span className="font-semibold break-all">{EMAIL}</span>
          </a>
        </div>

        <form
          onSubmit={send}
          className="rounded-3xl bg-white p-6 text-[#0F1B2D] shadow-2xl sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="font-semibold">
              Name
              <input
                name="name"
                required
                autoComplete="name"
                className={field}
              />
            </label>
            <label className="font-semibold">
              Email
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={field}
              />
            </label>
          </div>

          <fieldset className="mt-6">
            <legend className="font-semibold">Service</legend>
            <div className="flex flex-wrap gap-2 mt-3">
              {services.map((service, i) => (
                <label key={service} className="cursor-pointer">
                  <input
                    type="radio"
                    name="service"
                    value={service}
                    defaultChecked={i === 0}
                    className="sr-only peer"
                  />
                  <span className="block rounded-full border border-[#D8D4C8] px-4 py-2 text-sm font-medium transition peer-checked:border-[#071A2F] peer-checked:bg-[#071A2F] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#DAA939]">
                    {service}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block mt-6 font-semibold">
            What do you need?
            <textarea name="message" required rows={5} className={field} />
          </label>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#DAA939] py-4 font-bold transition hover:bg-[#F5B93F]"
          >
            Send request <ArrowUpRight />
          </button>
        </form>
      </div>
    </section>
  );
}
