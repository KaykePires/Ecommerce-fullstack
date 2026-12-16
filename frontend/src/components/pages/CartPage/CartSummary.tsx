import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles } from "lucide-react";

const formatBRL = (value: number) =>
  Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

interface CartSummaryProps {
  totalItems: number;
  subtotal: number;
  pixTotal: number;
}

export function CartSummary({
  totalItems,
  subtotal,
  pixTotal,
}: CartSummaryProps) {
  const pixSavings = subtotal - pixTotal;
  const installmentValue = subtotal / 12;

  return (
    <aside className="rounded-2xl border border-[#DFE7F6] bg-white p-6 shadow-[0_1px_2px_rgba(7,11,24,0.04)] lg:sticky lg:top-24">
      <div className="border-b border-[#DFE7F6] pb-4">
        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
          Resumo do pedido
        </p>
        <h2 className="mt-1 text-lg font-bold tracking-tight text-[#070B18]">
          Fechamento do carrinho
        </h2>
      </div>

      <dl className="space-y-3 border-b border-[#DFE7F6] py-4 text-sm">
        <div className="flex items-center justify-between text-[#475569]">
          <dt>
            Subtotal ({totalItems} {totalItems === 1 ? "item" : "itens"})
          </dt>
          <dd className="font-mono font-semibold tabular-nums text-[#070B18]">
            {formatBRL(subtotal)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-emerald-700">
          <dt className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Desconto Pix (5%)
          </dt>
          <dd className="font-mono font-semibold tabular-nums">
            - {formatBRL(pixSavings)}
          </dd>
        </div>

        <div className="flex items-center justify-between text-[#475569]">
          <dt>Despacho</dt>
          <dd className="font-mono text-xs font-medium text-[#070B18]">
            Em até 24h úteis
          </dd>
        </div>
      </dl>

      <div className="space-y-1.5 py-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-[#070B18]">
            Total no Pix
          </span>
          <span className="font-mono text-2xl font-bold tracking-tight tabular-nums text-[#070B18]">
            {formatBRL(pixTotal)}
          </span>
        </div>

        <p className="text-right text-xs text-[#64748B]">
          ou{" "}
          <span className="font-mono font-semibold tabular-nums text-[#070B18]">
            {formatBRL(subtotal)}
          </span>{" "}
          em até{" "}
          <span className="font-mono font-semibold tabular-nums text-[#070B18]">
            12x de {formatBRL(installmentValue)}
          </span>{" "}
          sem juros
        </p>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
        >
          Finalizar compra
        </button>

        <Link
          to="/"
          className="flex h-10 w-full items-center justify-center rounded-xl border border-[#DFE7F6] bg-white px-4 text-xs font-semibold text-[#334155] transition-colors hover:border-[#C1D0EE] hover:bg-[#F8FAFF] hover:text-[#070B18]"
        >
          Continuar comprando
        </Link>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#DFE7F6] bg-[#F8FAFF] px-3.5 py-2.5 text-xs text-[#475569]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#2563EB]" />
        <span>Compra protegida · Garantia direta de 2 anos Cobalt Pulse</span>
      </div>
    </aside>
  );
}
