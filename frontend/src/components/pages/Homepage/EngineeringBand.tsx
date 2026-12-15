export function EngineeringBand() {
  const pillars = [
    [
      "01",
      "Chassi monobloco CNC",
      "Alumínio aeroespacial com acabamento fosco anodizado.",
    ],
    [
      "02",
      "Atuação óptica 0,2 ms",
      "Zero debounce mecânico com polling rate nativo de 8000 Hz.",
    ],
    [
      "03",
      "Pronta entrega + 2 anos",
      "Despacho em 24h úteis e garantia direta no Brasil.",
    ],
  ];

  return (
    <section
      id="engenharia"
      className="bg-[#070B18] py-16 text-[#F8FAFC] lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 xl:px-0">
        <div className="space-y-5 lg:col-span-5">
          <div className="font-mono text-[10.5px] font-medium tracking-wider text-[#60A5FA]">
            ENGENHARIA CNC 6063
          </div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Usinagem sólida. Resposta instantânea.
          </h2>

          <div className="divide-y divide-[#1E2B4A] border-y border-[#1E2B4A]">
            {pillars.map(([idx, title, desc]) => (
              <div key={idx} className="flex items-start gap-3.5 py-4">
                <span className="font-mono text-xs font-medium text-[#60A5FA]">
                  {idx}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#F8FAFC]">
                    {title}
                  </div>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#catalogo"
            className="inline-flex h-11 items-center justify-center rounded-md bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Explorar linha CNC →
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-[#1E2B4A] bg-[#0E1528] h-72 sm:h-95">
            <img
              src="/images/pulse65-obsidian.jpg"
              alt="Teclado Pulse 65 em alumínio CNC Obsidian"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
