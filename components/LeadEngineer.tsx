const credentials = [
  "MSc Electronics",
  "PGD Wireless Communication",
  "COREN member",
  "NATE member",
];

export default function LeadEngineer() {
  return (
    <section id="about" className="bg-[#F4F3EE] py-16 text-[#0F1B2D] lg:py-28">
      <div className="flex flex-col gap-12 px-6 mx-auto max-w-7xl lg:flex-row lg:items-center lg:gap-20 lg:px-8">
        {/* Portrait: full width on phones (up to 448px), 40% on desktop */}
        <div className="relative self-center w-full max-w-md lg:w-2/5 lg:shrink-0">
          <div
            aria-hidden
            className="absolute inset-0 -translate-x-3 translate-y-3 rounded-3xl bg-[#DAA939]"
          />
          <img
            src="/team/eniola.jpg"
            alt="Eniola Joseph, lead engineer"
            className="relative block aspect-[4/5] w-full rounded-3xl bg-[#071A2F] object-cover text-white"
          />
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8A6A1F]">
            Lead engineer
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
            Eniola Joseph
          </h2>
          <p className="mt-5 max-w-lg text-lg text-[#4B5566]">
            Leading Stonegold&rsquo;s engineering across power line carrier,
            telecoms, inverter and automation work.
          </p>
          <ul className="flex flex-wrap gap-2 mt-6">
            {credentials.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[#D8D4C8] bg-white px-4 py-1.5 text-sm font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
