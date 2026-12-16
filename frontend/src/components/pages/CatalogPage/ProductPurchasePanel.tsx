import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../../../contexts/CartContext";
import type { ProductResponse } from "../../../types/Product";
import type { ProductVariantResponse } from "../../../types/ProductVariant";

const formatBRL = (value: number) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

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

interface ProductPurchasePanelProps {
  product: ProductResponse;
  variants: ProductVariantResponse[];
  selectedVariantIndex: number;
  onSelectVariant: (index: number) => void;
  onAddToCart?: () => void;
}

export function ProductPurchasePanel({
  product,
  variants,
  selectedVariantIndex,
  onSelectVariant,
  onAddToCart,
}: ProductPurchasePanelProps) {
  const { addToCart } = useCart();

  const selectedVariant = variants[selectedVariantIndex] ?? variants[0];
  const isOutOfStock = selectedVariant ? selectedVariant.quantity === 0 : false;
  const pixPrice = product.value * 0.95;
  const installmentPrice = product.value / 12;

  const parsedDate = product.productDate ? new Date(product.productDate) : null;
  const formattedDate =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toLocaleDateString("pt-BR")
      : "—";

  return (
    <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
      {/* Cabeçalho do produto */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-[#EEF3FF] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2563EB]">
            {product.category}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[#94A3B8]">
            SKU #{String(product.id).padStart(4, "0")}
          </span>

          {selectedVariant && (
            <span
              className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                selectedVariant.quantity === 0
                  ? "bg-red-50 text-red-700"
                  : selectedVariant.quantity <= 5
                  ? "bg-amber-50 text-amber-700"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  selectedVariant.quantity === 0
                    ? "bg-red-500"
                    : selectedVariant.quantity <= 5
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                }`}
              />
              {selectedVariant.quantity === 0
                ? "Esgotado"
                : selectedVariant.quantity <= 5
                ? `Últimas ${selectedVariant.quantity} un`
                : `${selectedVariant.quantity} em estoque`}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#070B18] sm:text-4xl">
          {product.name}
        </h1>

        {product.description && (
          <p className="text-sm leading-relaxed text-[#475569]">
            {product.description}
          </p>
        )}
      </div>

      {/* Bloco de preço */}
      <div className="rounded-2xl border border-[#DFE7F6] bg-white p-5 shadow-[0_1px_2px_rgba(7,11,24,0.04)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
              À vista no Pix
            </span>
            <p className="mt-0.5 text-3xl font-bold tracking-tight tabular-nums text-[#070B18]">
              {formatBRL(pixPrice)}
            </p>
          </div>
          <span className="rounded-md bg-[#EEF3FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#2563EB]">
            -5% Pix
          </span>
        </div>

        <div className="mt-3 border-t border-[#F1F5FF] pt-3 text-xs text-[#475569]">
          ou{" "}
          <span className="font-mono font-semibold tabular-nums text-[#070B18]">
            {formatBRL(product.value)}
          </span>{" "}
          em até{" "}
          <span className="font-mono font-semibold tabular-nums text-[#070B18]">
            12x de {formatBRL(installmentPrice)}
          </span>{" "}
          sem juros
        </div>
      </div>

      {/* Seletor de acabamento */}
      {variants.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#475569]">
              Acabamento:{" "}
              <strong className="font-semibold text-[#070B18]">
                {selectedVariant?.finish}
              </strong>
            </span>
            {selectedVariant && (
              <span className="font-mono text-[11px] tabular-nums text-[#64748B]">
                {selectedVariant.quantity}{" "}
                {selectedVariant.quantity === 1 ? "unidade" : "unidades"}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {variants.map((variant, index) => {
              const isActive = index === selectedVariantIndex;

              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => onSelectVariant(index)}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 text-xs font-semibold transition-[border-color,background-color,box-shadow,transform] duration-150 active:scale-[0.98] ${
                    isActive
                      ? "border-[#2563EB] bg-[#EEF3FF]/80 text-[#070B18] ring-2 ring-[#2563EB]/20"
                      : "border-[#DFE7F6] bg-white text-[#334155] hover:border-[#C1D0EE] hover:bg-[#F8FAFF]"
                  } ${variant.quantity === 0 ? "opacity-60" : ""}`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full ring-1 ring-black/20"
                    style={{ backgroundColor: getFinishColor(variant.finish) }}
                  />
                  <span>{variant.finish}</span>
                  {variant.quantity === 0 && (
                    <span className="font-mono text-[10px] font-normal text-red-600">
                      (esgotado)
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Ações principais */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => {
            addToCart(product, selectedVariant);
            onAddToCart?.();
          }}
          disabled={isOutOfStock}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#94A3B8] disabled:shadow-none"
        >
          <ShoppingBag className="h-4 w-4" />
          {isOutOfStock ? "Acabamento esgotado" : "Adicionar ao carrinho"}
        </button>

        <Link
          to="/"
          className="flex h-11 w-full items-center justify-center rounded-xl border border-[#DFE7F6] bg-white px-5 text-xs font-semibold text-[#334155] transition-colors hover:border-[#C1D0EE] hover:bg-[#F8FAFF] hover:text-[#070B18]"
        >
          Continuar explorando o catálogo
        </Link>
      </div>

      {/* Ficha técnica resumida */}
      <div className="overflow-hidden rounded-xl border border-[#DFE7F6] bg-white">
        <div className="border-b border-[#DFE7F6] bg-[#F8FAFF] px-4 py-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
            Especificações do item
          </span>
        </div>
        <dl className="divide-y divide-[#F1F5FF] text-xs">
          <div className="flex items-center justify-between px-4 py-2.5">
            <dt className="text-[#64748B]">Código</dt>
            <dd className="font-mono font-medium tabular-nums text-[#070B18]">
              CP-{String(product.id).padStart(4, "0")}
            </dd>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5">
            <dt className="text-[#64748B]">Categoria</dt>
            <dd className="font-medium text-[#070B18]">{product.category}</dd>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5">
            <dt className="text-[#64748B]">Acabamento selecionado</dt>
            <dd className="font-medium text-[#070B18]">
              {selectedVariant?.finish ?? "Padrão"}
            </dd>
          </div>
          <div className="flex items-center justify-between px-4 py-2.5">
            <dt className="text-[#64748B]">Cadastro no catálogo</dt>
            <dd className="font-mono tabular-nums text-[#070B18]">
              {formattedDate}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
