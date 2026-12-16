import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../../../contexts/CartContext";
import { BrandLogo } from "../../BrandLogo";
import { Footer } from "../../Footer";
import { CartItemCard } from "./CartItemCard";
import { CartSummary } from "./CartSummary";

export function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    pixTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F8FAFF] font-sans text-[#070B18] antialiased">
      <header className="sticky top-0 z-30 border-b border-[#DFE7F6] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 xl:px-0">
          <div className="flex items-center gap-6">
            <BrandLogo />
            <nav
              aria-label="Navegação estrutural"
              className="hidden items-center gap-2 text-xs text-[#64748B] sm:flex"
            >
              <Link to="/" className="transition-colors hover:text-[#070B18]">
                Início
              </Link>
              <span className="text-[#C1D0EE]">/</span>
              <span className="font-semibold text-[#070B18]">Carrinho</span>
            </nav>
          </div>

          <Link
            to="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-semibold text-[#070B18] transition-colors hover:border-[#C1D0EE] hover:bg-[#F8FAFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#475569]" />
            Continuar comprando
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 lg:py-12 xl:px-0">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#2563EB]">
              Cobalt Pulse · Checkout
            </p>
            <div className="mt-1 flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-[#070B18] sm:text-3xl">
                Seu carrinho
              </h1>
              <span className="rounded-md bg-[#EEF3FF] px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                {totalItems} {totalItems === 1 ? "item" : "itens"}
              </span>
            </div>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-semibold text-[#475569] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-[0.98]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Limpar carrinho
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <section className="mx-auto max-w-lg rounded-2xl border border-[#DFE7F6] bg-white px-6 py-16 text-center shadow-[0_12px_36px_rgba(7,11,24,0.04)]">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DFE7F6] bg-[#F8FAFF] text-[#2563EB]">
              <ShoppingBag className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-lg font-bold tracking-tight text-[#070B18]">
              Seu carrinho está vazio
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Adicione produtos do catálogo para acompanhar seu pedido com 5% de desconto no Pix.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.28)] transition-colors hover:bg-[#1D4ED8]"
            >
              Explorar catálogo
            </Link>
          </section>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <section className="overflow-hidden rounded-2xl border border-[#DFE7F6] bg-white shadow-[0_1px_2px_rgba(7,11,24,0.04)] lg:col-span-8">
              <div className="flex items-center justify-between border-b border-[#DFE7F6] bg-[#F8FAFF]/70 px-5 py-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">
                  Produtos selecionados
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Salvo automaticamente
                </span>
              </div>

              <div className="divide-y divide-[#DFE7F6]">
                {items.map((item) => (
                  <CartItemCard
                    key={`${item.product.id}-${item.variant?.id ?? "default"}`}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>
            </section>

            <div className="lg:col-span-4">
              <CartSummary
                totalItems={totalItems}
                subtotal={subtotal}
                pixTotal={pixTotal}
              />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
