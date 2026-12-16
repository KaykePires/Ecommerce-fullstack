import { useState } from "react";
import { Link } from "react-router-dom";
import type { ProductResponse } from "../../../types/Product";
import type { ProductVariantResponse } from "../../../types/ProductVariant";

const formatBRL = (value: number | string) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

function getFinishColor(finish: string): string {
  const normalized = finish.toLowerCase();
  if (normalized.includes("chalk") || normalized.includes("branco")) {
    return "#E8E3E6";
  }
  if (normalized.includes("crimson") || normalized.includes("vermelho")) {
    return "#E11D48";
  }
  if (normalized.includes("cobalt") || normalized.includes("azul")) {
    return "#2563EB";
  }
  return "#141215";
}

interface ProductCardProps {
  product: ProductResponse;
  imageURL?: string;
  onAddToCart?: (
    product: ProductResponse,
    variant?: ProductVariantResponse
  ) => void;
}

export function ProductCard({
  product,
  imageURL,
  onAddToCart,
}: ProductCardProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const variants = product.variants ?? [];
  const activeVariant = variants[selectedVariantIdx] ?? variants[0];
  const cardImage = imageURL ?? activeVariant?.imageURL;

  const numericValue = Number(product.value || 0);
  const pixValue = numericValue * 0.95;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#DFE7F6] bg-white transition hover:-translate-y-0.5 hover:border-[#C1D0EE] hover:shadow-[0_10px_28px_rgba(7,11,24,0.06)]">
      {/* Área visual do produto */}
      <Link
        to={`/produto/${product.id}`}
        className="relative block h-44 w-full overflow-hidden bg-[#070B18]"
      >
        {cardImage ? (
          <img
            src={cardImage}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <span className="rounded border border-[#1E2B4A] bg-[#0E1528] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                {product.category}
              </span>
              <span className="font-mono text-[10px] text-[#64748B]">
                #{product.id}
              </span>
            </div>

            <div className="flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E2B4A] bg-[#0E1528] transition group-hover:scale-105 group-hover:border-[#2563EB]">
                <img
                  src="/images/Bolt%20Vector.svg"
                  alt="Cobalt Pulse"
                  className="h-6 w-6 object-contain brightness-0 invert"
                />
              </span>
            </div>

            <div className="font-mono text-[10px] text-[#94A3B8]">
              {activeVariant?.finish ?? "Cobalt Pulse CNC"}
            </div>
          </div>
        )}

        {product.badge && (
          <span className="absolute right-3 top-3 rounded border border-[#C1D0EE] bg-[#EEF3FF]/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB] backdrop-blur">
            {product.badge}
          </span>
        )}
      </Link>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
              {product.category}
            </span>

            {/* Seletor real de acabamentos vindo de product.variants */}
            {variants.length > 0 && (
              <div className="flex items-center gap-1.5">
                {variants.map((variant, idx) => {
                  const active = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      title={variant.finish}
                      aria-label={`Acabamento ${variant.finish}`}
                      onClick={() => setSelectedVariantIdx(idx)}
                      style={{ backgroundColor: getFinishColor(variant.finish) }}
                      className={`h-3 w-3 cursor-pointer rounded-full border transition ${
                        active
                          ? "scale-110 border-[#2563EB] ring-2 ring-[#2563EB]/30"
                          : "border-[#C1D0EE] hover:scale-105"
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <h3 className="line-clamp-1 text-base font-bold leading-snug text-[#070B18]">
            <Link
              to={`/produto/${product.id}`}
              className="transition-colors hover:text-[#2563EB]"
            >
              {product.name}
            </Link>
          </h3>

          {product.description && (
            <p className="line-clamp-1 text-xs text-[#64748B]">
              {product.description}
            </p>
          )}
        </div>

        <div className="flex items-end justify-between border-t border-[#F1F5FF] pt-3">
          <div>
            <p className="text-base font-bold text-[#070B18]">
              {formatBRL(numericValue)}
            </p>
            <p className="font-mono text-[10.5px] font-medium text-[#2563EB]">
              {formatBRL(pixValue)} Pix
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart?.(product, activeVariant)}
            className="h-8 cursor-pointer rounded-md border border-[#DFE7F6] bg-[#EEF3FF] px-3 text-xs font-semibold text-[#2563EB] transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white active:scale-[0.98]"
          >
            + Carrinho
          </button>
        </div>
      </div>
    </article>
  );
}
