import { Link } from "react-router-dom";
import type { ProductResponse } from "../../../types/Product";

interface HeroSectionProps {
  featuredProduct?: ProductResponse;
  totalProducts: number;
}

const formatBRL = (value: number | string) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

export function HeroSection({
  featuredProduct,
  totalProducts,
}: HeroSectionProps) {
  const heroImage =
    featuredProduct?.variants?.[0]?.imageURL || "/images/pulse65-obsidian.jpg";
  const heroTitle = featuredProduct?.name ?? "PULSE 65 · OBSIDIAN";
  const heroPrice = featuredProduct
    ? formatBRL(featuredProduct.value)
    : "R$ 689,90";

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-14 lg:grid-cols-12 lg:gap-14 lg:py-16 xl:px-0">
      {/* Coluna editorial esquerda */}
      <div className="space-y-6 lg:col-span-5">
        <div className="inline-flex items-center gap-2 rounded border border-[#C1D0EE] bg-[#EEF3FF] px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-wider text-[#2563EB]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          LINHA COBALT PULSE · ALUMÍNIO CNC 6063
        </div>

        <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-[#070B18] sm:text-5xl">
          Hardware CNC de precisão para sua mesa.
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-[#475569]">
          Teclados ópticos de 0,2 ms, mouses de 49 g e áudio de referência
          usinados em alumínio com entrega em 24h.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#catalogo"
            className="inline-flex h-11 items-center justify-center rounded-md bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] active:scale-[0.98]"
          >
            Explorar catálogo →
          </a>
          <Link
            to="/register"
            className="inline-flex h-11 items-center justify-center rounded-md border border-[#C1D0EE] bg-white px-5 text-sm font-semibold text-[#070B18] transition hover:bg-[#EEF3FF]"
          >
            Criar conta grátis
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-6 border-t border-[#DFE7F6] pt-6 sm:grid-cols-4">
          <div>
            <div className="text-lg font-bold text-[#070B18]">
              {totalProducts > 0 ? totalProducts : "0,2 ms"}
            </div>
            <div className="text-xs text-[#64748B]">
              {totalProducts > 0 ? "Produtos ativos" : "Resposta óptica"}
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-[#070B18]">49 g</div>
            <div className="text-xs text-[#64748B]">Mouse sem fio</div>
          </div>
          <div>
            <div className="text-lg font-bold text-[#070B18]">32-bit</div>
            <div className="text-xs text-[#64748B]">DAC USB-C</div>
          </div>
          <div>
            <div className="text-lg font-bold text-[#070B18]">5% off</div>
            <div className="text-xs text-[#64748B]">À vista no Pix</div>
          </div>
        </div>
      </div>

      {/* Palco visual direito */}
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-[#C1D0EE] bg-[#070B18] lg:col-span-7 lg:aspect-auto lg:h-117">
        <img
          src={heroImage}
          alt={heroTitle}
          className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
        />
        <div className="absolute left-5 top-5 inline-flex items-center gap-2.5 rounded-md border border-[#1E2B4A] bg-[#070B18]/85 px-3 py-1.5 font-mono text-[11px] backdrop-blur">
          <span className="font-medium uppercase tracking-wide text-[#F8FAFC]">
            {heroTitle}
          </span>
          <span className="text-[#60A5FA]">{heroPrice}</span>
        </div>
      </div>
    </section>
  );
}
