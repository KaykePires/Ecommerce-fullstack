import type { ProductResponse } from "../../../types/Product";
import type { ProductVariantResponse } from "../../../types/ProductVariant";

function getFinishColor(finish: string): string {
  const normalized = finish.toLowerCase();
  if (
    normalized.includes("crimson") ||
    normalized.includes("red") ||
    normalized.includes("vermelh")
  ) {
    return "#E11D48";
  }
  if (
    normalized.includes("chalk") ||
    normalized.includes("white") ||
    normalized.includes("branc")
  ) {
    return "#E8E3E6";
  }
  if (
    normalized.includes("cobalt") ||
    normalized.includes("blue") ||
    normalized.includes("azul")
  ) {
    return "#2563EB";
  }
  return "#141215";
}

interface ProductGalleryProps {
  product: ProductResponse;
  variants: ProductVariantResponse[];
  selectedVariantIndex: number;
  onSelectVariant: (index: number) => void;
}

export function ProductGallery({
  product,
  variants,
  selectedVariantIndex,
  onSelectVariant,
}: ProductGalleryProps) {
  const selectedVariant = variants[selectedVariantIndex] ?? variants[0];

  return (
    <div className="space-y-4 lg:col-span-7">
      {/* Palco principal da imagem */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DFE7F6] bg-[#070B18] shadow-[0_12px_36px_rgba(7,11,24,0.06)]">
        {selectedVariant?.imageURL ? (
          <img
            src={selectedVariant.imageURL}
            alt={`${product.name} — ${selectedVariant.finish}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1E2B4A] bg-[#0E1528]">
              <img
                src="/images/Bolt%20Vector.svg"
                alt={product.name}
                className="h-8 w-8 object-contain brightness-0 invert"
              />
            </span>
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#60A5FA]">
                {selectedVariant?.finish ?? product.category}
              </p>
              <p className="text-sm font-medium text-[#94A3B8]">
                {product.name}
              </p>
            </div>
          </div>
        )}

        {/* Etiquetas sobre a foto */}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          {selectedVariant && (
            <span className="rounded-md border border-white/15 bg-[#070B18]/75 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur">
              Acabamento · {selectedVariant.finish}
            </span>
          )}
          {product.badge && (
            <span className="ml-auto rounded-md border border-[#C1D0EE] bg-[#EEF3FF]/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#2563EB] backdrop-blur">
              {product.badge}
            </span>
          )}
        </div>
      </div>

      {/* Miniaturas por acabamento */}
      {variants.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {variants.map((variant, index) => {
            const isActive = index === selectedVariantIndex;

            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => onSelectVariant(index)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-white text-left transition ${
                  isActive
                    ? "border-[#2563EB] ring-2 ring-[#2563EB]/20"
                    : "border-[#DFE7F6] hover:border-[#C1D0EE]"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070B18]">
                  {variant.imageURL ? (
                    <img
                      src={variant.imageURL}
                      alt={variant.finish}
                      className="h-full w-full object-cover transition duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0E1528]">
                      <span
                        className="h-4 w-4 rounded-full ring-2 ring-white/25"
                        style={{ backgroundColor: getFinishColor(variant.finish) }}
                      />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-1.5 px-2.5 py-2">
                  <span className="truncate text-xs font-semibold text-[#070B18]">
                    {variant.finish}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#64748B]">
                    {variant.quantity} un
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Faixa de garantias CNC */}
      <div className="grid grid-cols-3 divide-x divide-[#DFE7F6] overflow-hidden rounded-xl border border-[#DFE7F6] bg-white">
        <div className="px-4 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B]">
            Despacho
          </p>
          <p className="mt-1 text-xs font-semibold text-[#070B18] sm:text-sm">
            Em até 24h úteis
          </p>
        </div>
        <div className="px-4 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B]">
            Garantia
          </p>
          <p className="mt-1 text-xs font-semibold text-[#070B18] sm:text-sm">
            2 anos direta
          </p>
        </div>
        <div className="px-4 py-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B]">
            Chassi
          </p>
          <p className="mt-1 text-xs font-semibold text-[#070B18] sm:text-sm">
            Alumínio CNC
          </p>
        </div>
      </div>
    </div>
  );
}
