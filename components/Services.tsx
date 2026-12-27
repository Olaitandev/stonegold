import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

// `span` sets each tile's size in the bento grid
const services = [
  {
    title: "Power line carrier (PLC)",
    text: "Procurement, installation and maintenance of PLC systems for domestic power companies.",
    image: unsplash("photo-1563068261-13ebbdf16aa3"),
    span: "md:col-span-2 lg:row-span-2",
  },
  {
    title: "Grid and off-grid inverters",
    text: "Procurement, installation and servicing of grid-tied and off-grid inverters.",
    image: unsplash("photo-1635424709961-f3a150459ad4"),
    span: "md:col-span-2",
  },
  {
    title: "Immobilizers and trackers",
    text: "Installation of car immobilizers and vehicle tracking devices.",
    image: unsplash("photo-1553260202-d1f2ce03298b"),
    span: "",
  },
  {
    title: "Home automation",
    text: "Installation and maintenance of home automation systems.",
    image: "/services/home-automation.jpg", // add your photo to /public/services
    span: "",
  },
  {
    title: "Telecommunications equipment",
    text: "Installation and servicing of telecoms equipment.",
    image: unsplash("photo-1658330968675-94e15ed262e9"),
    span: "lg:col-span-2",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#F4F3EE] py-20 lg:py-28">
      <div className="px-6 mx-auto max-w-7xl lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8A6A1F]">
          What we do
        </p>
        <h2 className="mt-3 max-w-2xl text-balance text-4xl font-bold tracking-tight text-[#0F1B2D] sm:text-5xl">
          Five services, one engineering team
        </h2>

        <div className="mt-12 grid auto-rows-[18rem] gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-[#071A2F] p-7 text-white ${service.span}`}
            >
              {/* The gradient shows if a photo is missing */}
              <div
                aria-hidden
                className="absolute inset-0 transition duration-700 bg-center bg-cover -z-20 group-hover:scale-110 motion-reduce:transition-none"
                style={{
                  backgroundImage: `url(${service.image}), linear-gradient(135deg, #1B4A7A, #071A2F)`,
                }}
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/10"
              />

              <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="max-w-md mt-2 text-white/85">{service.text}</p>
            </article>
          ))}

          <Link
            href="#contact"
            className="group flex flex-col justify-between rounded-3xl bg-[#DAA939] p-7 text-[#0F1B2D] transition hover:bg-[#F5B93F] lg:col-span-2"
          >
            <h3 className="max-w-sm text-3xl font-bold">
              Not sure which service you need?
            </h3>
            <span className="flex items-center justify-between font-semibold">
              Talk to an engineer
              <ArrowUpRight className="transition size-8 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
