import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem } from "../../../contexts/CartContext";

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

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (
    productId: number,
    quantity: number,
    variantId?: number
  ) => void;
  onRemove: (productId: number, variantId?: number) => void;
}

export function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemCardProps) {
  const { product, variant, quantity } = item;
  const imageSrc =
    variant?.imageURL ?? product.variants?.find((v) => v.imageURL)?.imageURL;
  const lineSubtotal = product.value * quantity;
  const linePix = lineSubtotal * 0.95;

  return (
    <article className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start">
      <Link
        to={`/produto/${product.id}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#070B18] ring-1 ring-inset ring-black/10"
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.name}
            className="h-full w-full object-cover transition duration-200 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#0E1528]">
            <img
              src="/images/Bolt%20Vector.svg"
              alt={product.name}
              className="h-7 w-7 object-contain brightness-0 invert"
            />
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#EEF3FF] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                {product.category}
              </span>
              <span className="font-mono text-[10.5px] tabular-nums text-[#94A3B8]">
                #{String(product.id).padStart(3, "0")}
              </span>
            </div>

            <h3 className="text-base font-bold leading-snug text-[#070B18]">
              <Link
                to={`/produto/${product.id}`}
                className="transition-colors hover:text-[#2563EB]"
              >
                {product.name}
              </Link>
            </h3>

            {variant && (
              <div className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-[#F8FAFF] px-2 py-0.5 text-xs text-[#334155]">
                <span
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15"
                  style={{ backgroundColor: getFinishColor(variant.finish) }}
                />
                <span>Acabamento: {variant.finish}</span>
              </div>
            )}
          </div>

          <div className="shrink-0 sm:text-right">
            <p className="font-mono text-base font-bold tabular-nums text-[#070B18]">
              {formatBRL(lineSubtotal)}
            </p>
            <p className="font-mono text-xs font-medium tabular-nums text-[#2563EB]">
              {formatBRL(linePix)} no Pix
            </p>
            {quantity > 1 && (
              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#64748B]">
                {formatBRL(product.value)} cada
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5FF] pt-3">
          <div className="inline-flex h-9 items-center overflow-hidden rounded-lg border border-[#DFE7F6] bg-[#F8FAFF]">
            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(product.id, quantity - 1, variant?.id)
              }
              aria-label={`Diminuir quantidade de ${product.name}`}
              className="flex h-full w-9 cursor-pointer items-center justify-center text-[#334155] transition-colors hover:bg-[#EEF3FF] hover:text-[#2563EB] active:scale-95"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="flex min-w-10 items-center justify-center border-x border-[#DFE7F6] bg-white px-2 font-mono text-xs font-semibold tabular-nums text-[#070B18]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                onUpdateQuantity(product.id, quantity + 1, variant?.id)
              }
              aria-label={`Aumentar quantidade de ${product.name}`}
              className="flex h-full w-9 cursor-pointer items-center justify-center text-[#334155] transition-colors hover:bg-[#EEF3FF] hover:text-[#2563EB] active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(product.id, variant?.id)}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-medium text-[#475569] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.98]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remover
          </button>
        </div>
      </div>
    </article>
  );
}
