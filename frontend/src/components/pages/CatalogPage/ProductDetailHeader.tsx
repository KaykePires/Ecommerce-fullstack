import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../../../contexts/CartContext";
import { BrandLogo } from "../../BrandLogo";

interface ProductDetailHeaderProps {
  category?: string;
  productName?: string;
}

export function ProductDetailHeader({
  category,
  productName,
}: ProductDetailHeaderProps) {
  const { totalItems } = useCart();
  return (
    <header className="sticky top-0 z-30 border-b border-[#DFE7F6] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 xl:px-0">
        <div className="flex min-w-0 items-center gap-6">
          <BrandLogo />

          {category && productName && (
            <nav
              aria-label="Navegação estrutural"
              className="hidden min-w-0 items-center gap-2 text-xs text-[#64748B] md:flex"
            >
              <Link to="/" className="transition-colors hover:text-[#070B18]">
                Início
              </Link>
              <span className="text-[#C1D0EE]">/</span>
              <span className="shrink-0">{category}</span>
              <span className="text-[#C1D0EE]">/</span>
              <span className="max-w-64 truncate font-semibold text-[#070B18]">
                {productName}
              </span>
            </nav>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to="/"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-semibold text-[#070B18] transition-colors hover:border-[#C1D0EE] hover:bg-[#F8FAFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#475569]" />
            <span className="hidden sm:inline">Voltar à loja</span>
          </Link>

          <Link
            to="/carrinho"
            className="flex h-9 items-center gap-2 rounded-md bg-[#070B18] px-3 text-xs font-semibold text-[#F8FAFC] transition hover:bg-[#15203B]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Carrinho</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded bg-[#2563EB] px-1 font-mono text-[10.5px] tabular-nums text-white">
              {totalItems}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
