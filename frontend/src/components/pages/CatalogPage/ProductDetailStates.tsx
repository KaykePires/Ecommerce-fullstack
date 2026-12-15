import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { ProductDetailHeader } from "./ProductDetailHeader";

export function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen w-full bg-[#F8FAFF] font-sans text-[#070B18] antialiased">
      <ProductDetailHeader />

      <main className="mx-auto max-w-7xl px-5 py-10 xl:px-0">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-[#EEF3FF]" />
            <div className="grid grid-cols-3 gap-3">
              <div className="h-20 animate-pulse rounded-xl bg-white ring-1 ring-[#DFE7F6]" />
              <div className="h-20 animate-pulse rounded-xl bg-white ring-1 ring-[#DFE7F6]" />
              <div className="h-20 animate-pulse rounded-xl bg-white ring-1 ring-[#DFE7F6]" />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="h-5 w-32 animate-pulse rounded bg-[#EEF3FF]" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-[#EEF3FF]" />
            <div className="h-16 w-full animate-pulse rounded bg-[#F1F5F9]" />
            <div className="h-28 w-full animate-pulse rounded-xl bg-white ring-1 ring-[#DFE7F6]" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-[#EEF3FF]" />
          </div>
        </div>
      </main>
    </div>
  );
}

interface ProductDetailErrorProps {
  message: string;
}

export function ProductDetailError({ message }: ProductDetailErrorProps) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F8FAFF] font-sans text-[#070B18] antialiased">
      <ProductDetailHeader />

      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[#DFE7F6] bg-white p-8 text-center shadow-[0_12px_36px_rgba(7,11,24,0.06)]">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600">
            <AlertCircle className="h-5 w-5" />
          </span>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
            SKU indisponível
          </p>
          <h1 className="mt-1 text-lg font-bold tracking-tight text-[#070B18]">
            {message}
          </h1>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Verifique o endereço ou retorne ao catálogo para explorar os periféricos disponíveis.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar para a loja
          </Link>
        </div>
      </main>
    </div>
  );
}
