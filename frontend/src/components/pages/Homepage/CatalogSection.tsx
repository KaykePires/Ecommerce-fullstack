import { Search } from "lucide-react";
import type { ProductResponse } from "../../../types/Product";
import type { ProductVariantResponse } from "../../../types/ProductVariant";
import { ProductCard } from "./ProductCard";

interface CatalogSectionProps {
  products: ProductResponse[];
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  loading: boolean;
  error: string;
  onRetry: () => void;
  onAddToCart: (
    product: ProductResponse,
    variant?: ProductVariantResponse
  ) => void;
}

export function CatalogSection({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  search,
  onSearchChange,
  loading,
  error,
  onRetry,
  onAddToCart,
}: CatalogSectionProps) {
  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-5 py-16 xl:px-0">
      {/* Cabeçalho + Filtros horizontais */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-[10.5px] font-medium tracking-wider text-[#2563EB]">
            SELEÇÃO DE HARDWARE · {products.length}{" "}
            {products.length === 1 ? "PRODUTO" : "PRODUTOS"}
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#070B18] sm:text-3xl">
            Destaques da linha
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`h-8 cursor-pointer rounded-md px-3 text-xs font-semibold transition ${
                  active
                    ? "bg-[#2563EB] text-white"
                    : "border border-[#DFE7F6] bg-white text-[#475569] hover:border-[#C1D0EE] hover:text-[#070B18]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Busca no mobile */}
      <div className="mb-6 flex h-10 items-center gap-2 rounded-md border border-[#DFE7F6] bg-white px-3 sm:hidden">
        <Search className="h-4 w-4 text-[#64748B]" />
        <input
          type="text"
          value={search}
          onChange={({ target }) => onSearchChange(target.value)}
          placeholder="Buscar hardware..."
          className="w-full bg-transparent text-xs text-[#070B18] placeholder-[#64748B] outline-none"
        />
      </div>

      {/* Estado de erro */}
      {error && (
        <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-6 py-5 text-sm text-red-700 sm:flex-row">
          <span>{error}</span>
          <button
            type="button"
            onClick={onRetry}
            className="h-9 cursor-pointer rounded-md bg-red-600 px-4 text-xs font-semibold text-white transition hover:bg-red-700"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Loading skeleton */}
      {!error && loading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="animate-pulse overflow-hidden rounded-xl border border-[#DFE7F6] bg-white"
            >
              <div className="h-44 bg-[#E5ECFC]" />
              <div className="space-y-3 p-4">
                <div className="h-3 w-20 rounded bg-[#DFE7F6]" />
                <div className="h-4 w-3/4 rounded bg-[#DFE7F6]" />
                <div className="flex items-center justify-between pt-2">
                  <div className="h-5 w-24 rounded bg-[#DFE7F6]" />
                  <div className="h-8 w-20 rounded bg-[#DFE7F6]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Estado vazio */}
      {!error && !loading && products.length === 0 && (
        <div className="rounded-xl border border-[#DFE7F6] bg-white px-6 py-14 text-center">
          <p className="text-base font-bold text-[#070B18]">
            Nenhum produto encontrado
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Limpe a busca ou troque o filtro de categoria para ver o catálogo.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              onSelectCategory("Todos");
            }}
            className="mt-4 h-9 cursor-pointer rounded-md bg-[#2563EB] px-4 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Mostrar todos os produtos
          </button>
        </div>
      )}

      {/* Grade 4 colunas */}
      {!error && !loading && products.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
