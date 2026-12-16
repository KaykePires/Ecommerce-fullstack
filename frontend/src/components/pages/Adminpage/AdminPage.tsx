import { useState, useEffect } from "react";
import { createProduct, deleteProduct, getAllProducts, updateProduct } from "../../../services/productService";
import type { ProductRequest, ProductResponse } from "../../../types/Product";

export function AdminPage() {
    const [products, setProducts] = useState<ProductResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [imageURL, setImageURL] = useState("");
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [value, setValue] = useState("");
    const [badge, setBagde] = useState("");
    const payload: ProductRequest = { name, description, category, value: Number(value), badge: badge || null };

  

     useEffect(() => {
        let active = true;
    
        async function fetchInitialProducts() {
          try {
            const listItems = await getAllProducts();
            if (active) {
              setProducts(listItems);
            }
          } catch {
            if (active) {
              setError("Não foi possível carregar os produtos da API no momento.");
            }
          } finally {
            if (active) {
              setLoading(false);
            }
          }
        }
        
    fetchInitialProducts();

    return () => {
      active = false;
    };
  }, []);
    

    async function handleDelete(id: number) {
            if (!window.confirm("Tem certeza que deseja excluir?")) return;
                try {
                    await deleteProduct(id);
                    setProducts((prev) => prev.filter((products) => products.id !== id));
                   
                } catch (error) {
                    setError("Não foi possível excluir o produto.")
                }
            
        }


    async function handleUpdateAndCreate(e: React.FormEvent){
        e.preventDefault()
        

        try {
             if(editingId === null){
            
           const create = await createProduct(payload);
           setProducts((prev) => [...prev, create]); // adiciona no fim da lista
        }else{
            const updated = await updateProduct(editingId, payload);
            setProducts((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p)));

        }
            setEditingId(null);
        } catch (error) {
            setError("Não foi possível salvar o produto.");
        }
        
    }


       return (
    <div className="min-h-screen w-full bg-[#F8FAFF] font-sans text-[#070B18] antialiased">
      <div className="flex min-h-screen">
        {/* Sidebar fixa (desktop) */}
        <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-[#DFE7F6] bg-[#F8FAFF] px-4 py-6 lg:flex">
          <div className="space-y-8">
            <a href="/" className="flex items-center gap-2.5 px-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFE7F6] bg-white shadow-[0_1px_3px_rgba(7,11,24,0.06)]">
                <img
                  src="/images/Bolt%20Vector.svg"
                  alt="Logo Cobalt Pulse"
                  className="h-5 w-5 object-contain"
                />
              </span>
              <div className="leading-tight">
                <span className="block text-sm font-bold tracking-tight text-[#070B18]">
                  Cobalt Pulse
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B]">
                  Admin Console
                </span>
              </div>
            </a>

            <nav className="space-y-1">
              <p className="px-2 pb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#94A3B8]">
                Operacional
              </p>

              <div className="flex items-center justify-between rounded-lg border border-[#DFE7F6] bg-white px-3 py-2 text-sm font-semibold text-[#070B18] shadow-[0_1px_2px_rgba(7,11,24,0.04)]">
                <span className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  Produtos
                </span>
                <span className="rounded bg-[#EEF3FF] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#2563EB]">
                  {loading ? "—" : products.length}
                </span>
              </div>

              <a
                href="/"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#EEF3FF]/70 hover:text-[#070B18]"
              >
                <svg
                  className="h-4 w-4 text-[#64748B]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                Ver vitrine
              </a>
            </nav>
          </div>

          {/* Status da API */}
          <div className="rounded-xl border border-[#DFE7F6] bg-white px-3.5 py-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#64748B]">
                Status API
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#070B18]">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    error ? "bg-red-500" : "bg-emerald-500"
                  }`}
                />
                {error ? "Alerta" : "Online"}
              </span>
            </div>
            <p className="mt-1 truncate font-mono text-[11px] text-[#94A3B8]">
              /dashboard/produtos
            </p>
          </div>
        </aside>

        {/* Área principal */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Topo */}
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#DFE7F6] bg-white/95 px-5 backdrop-blur lg:px-8">
            <div className="flex items-center gap-3">
              <a
                href="/"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFE7F6] bg-white shadow-[0_1px_3px_rgba(7,11,24,0.06)] lg:hidden"
              >
                <img
                  src="/images/Bolt%20Vector.svg"
                  alt="Logo Cobalt Pulse"
                  className="h-5 w-5 object-contain"
                />
              </a>

              <div className="flex items-center gap-2 text-xs text-[#64748B]">
                <span className="hidden sm:inline">Painel Admin</span>
                <span className="hidden text-[#C1D0EE] sm:inline">/</span>
                <span className="font-semibold text-[#070B18]">Produtos</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden rounded-md border border-[#DFE7F6] bg-[#F8FAFF] px-2.5 py-1 font-mono text-[11px] tabular-nums text-[#475569] sm:inline-block">
                {loading ? "Sincronizando..." : `${products.length} SKUs ativos`}
              </span>
              <a
                href="/"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-semibold text-[#070B18] transition-colors hover:border-[#C1D0EE] hover:bg-[#F8FAFF]"
              >
                ← Voltar à loja
              </a>
            </div>
          </header>

          {/* Conteúdo */}
          <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-5 py-7 lg:px-8">
            {/* Cabeçalho da visão */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#2563EB]">
                  Inventário · Hardware CNC
                </p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#070B18]">
                  Produtos cadastrados
                </h1>
                <p className="mt-1 text-sm text-[#64748B]">
                  Acompanhe preços em BRL, acabamentos disponíveis e estoque por variante.
                </p>
              </div>
            </div>

            {/* Alerta de erro */}
            {error && (
              <div
                role="alert"
                className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <div className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{error}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setError("")}
                  aria-label="Fechar alerta"
                  className="cursor-pointer rounded p-1 text-red-500 transition-colors hover:bg-red-100 hover:text-red-700"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Faixa única de métricas */}
            <section className="grid grid-cols-2 divide-y divide-[#DFE7F6] overflow-hidden rounded-xl border border-[#DFE7F6] bg-white shadow-[0_1px_2px_rgba(7,11,24,0.04)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="px-5 py-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                  SKUs ativos
                </p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-[#070B18]">
                  {loading ? "—" : products.length}
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  {loading
                    ? "Carregando..."
                    : `${
                        new Set(products.map((p) => p.category).filter(Boolean)).size
                      } categorias`}
                </p>
              </div>

              <div className="px-5 py-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                  Acabamentos
                </p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-[#070B18]">
                  {loading
                    ? "—"
                    : products.reduce(
                        (acc, product) => acc + (product.variants?.length ?? 0),
                        0
                      )}
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">Variantes CNC</p>
              </div>

              <div className="px-5 py-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                  Estoque total
                </p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-[#070B18]">
                  {loading
                    ? "—"
                    : products.reduce(
                        (acc, product) =>
                          acc +
                          (product.variants?.reduce(
                            (sum, variant) => sum + variant.quantity,
                            0
                          ) ?? 0),
                        0
                      )}
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Unidades disponíveis
                </p>
              </div>

              <div className="px-5 py-4">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#64748B]">
                  Valor em inventário
                </p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-[#070B18]">
                  {loading
                    ? "—"
                    : new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                        maximumFractionDigits: 0,
                      }).format(
                        products.reduce(
                          (acc, product) =>
                            acc +
                            product.value *
                              (product.variants?.reduce(
                                (sum, variant) => sum + variant.quantity,
                                0
                              ) ?? 0),
                          0
                        )
                      )}
                </p>
                <p className="mt-0.5 text-xs text-[#94A3B8]">Base preço cheio</p>
              </div>
            </section>

            {/* Formulário de Criar / Editar Produto */}
            <section
              id="admin-product-form"
              className={`overflow-hidden rounded-xl border bg-white shadow-[0_1px_2px_rgba(7,11,24,0.04)] transition-colors ${
                editingId !== null ? "border-[#2563EB]/50" : "border-[#DFE7F6]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFE7F6] bg-[#F8FAFF]/70 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-sm font-semibold text-[#070B18]">
                    {editingId === null ? "Novo produto" : "Editar produto"}
                  </h2>
                  <span className="rounded bg-[#EEF3FF] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#2563EB]">
                    {editingId === null
                      ? "Criar SKU"
                      : `SKU #${String(editingId).padStart(3, "0")}`}
                  </span>
                </div>

                {editingId !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setName("");
                      setDescription("");
                      setCategory("");
                      setValue("");
                      setBagde("");
                      setError("");
                    }}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-2.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#C1D0EE] hover:text-[#070B18]"
                  >
                    Cancelar edição
                  </button>
                )}
              </div>

              <form onSubmit={handleUpdateAndCreate} className="space-y-4 p-5">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="space-y-1.5 md:col-span-5">
                    <label
                      htmlFor="product-name"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Nome do produto
                    </label>
                    <input
                      id="product-name"
                      type="text"
                      value={name}
                      onChange={({ target }) => setName(target.value)}
                      required
                      minLength={5}
                      maxLength={100}
                      placeholder="Ex: Pulse 65 Wireless CNC"
                      className="h-10 w-full rounded-lg border border-[#DFE7F6] bg-[#F8FAFF] px-3 text-sm text-[#070B18] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-3">
                    <label
                      htmlFor="product-category"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Categoria
                    </label>
                    <input
                      id="product-category"
                      type="text"
                      value={category}
                      onChange={({ target }) => setCategory(target.value)}
                      required
                      minLength={5}
                      maxLength={100}
                      placeholder="Ex: Teclados"
                      className="h-10 w-full rounded-lg border border-[#DFE7F6] bg-[#F8FAFF] px-3 text-sm text-[#070B18] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label
                      htmlFor="product-value"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Preço (BRL)
                    </label>
                    <input
                      id="product-value"
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={value}
                      onChange={({ target }) => setValue(target.value)}
                      required
                      placeholder="1299.90"
                      className="h-10 w-full rounded-lg border border-[#DFE7F6] bg-[#F8FAFF] px-3 font-mono text-sm tabular-nums text-[#070B18] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label
                      htmlFor="product-badge"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Badge <span className="font-normal text-[#94A3B8]">(opc.)</span>
                    </label>
                    <input
                      id="product-badge"
                      type="text"
                      value={badge}
                      onChange={({ target }) => setBagde(target.value)}
                      minLength={2}
                      maxLength={20}
                      placeholder="Ex: Novo"
                      className="h-10 w-full rounded-lg border border-[#DFE7F6] bg-[#F8FAFF] px-3 text-sm text-[#070B18] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
                  <div className="space-y-1.5 md:col-span-9">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="product-description"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Descrição
                      </label>
                      <span className="font-mono text-[10px] tabular-nums text-[#94A3B8]">
                        {description.length}/120
                      </span>
                    </div>
                    <input
                      id="product-description"
                      type="text"
                      value={description}
                      onChange={({ target }) => setDescription(target.value)}
                      required
                      minLength={5}
                      maxLength={120}
                      placeholder="Ex: Teclado mecânico 65% usinado em alumínio 6063 com gasket mount."
                      className="h-10 w-full rounded-lg border border-[#DFE7F6] bg-[#F8FAFF] px-3 text-sm text-[#070B18] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-[0_1px_2px_rgba(37,99,235,0.28)] transition-[background-color,transform] duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 active:scale-[0.97]"
                    >
                      {editingId === null ? "Cadastrar produto" : "Salvar alterações"}
                    </button>
                  </div>
                </div>
              </form>
            </section>

            {/* Tabela principal do catálogo */}
            <section className="overflow-hidden rounded-xl border border-[#DFE7F6] bg-white shadow-[0_1px_2px_rgba(7,11,24,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFE7F6] bg-[#F8FAFF]/70 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-sm font-semibold text-[#070B18]">
                    Catálogo ativo
                  </h2>
                  <span className="rounded bg-[#EEF3FF] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#2563EB]">
                    {products.length} {products.length === 1 ? "item" : "itens"}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#64748B]">
                  Preços em BRL · Alterações imediatas na API
                </span>
              </div>

              {loading ? (
                <div className="divide-y divide-[#DFE7F6]">
                  {[1, 2, 3, 4, 5].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="h-11 w-11 animate-pulse rounded-lg bg-[#EEF3FF]" />
                        <div className="space-y-2">
                          <div className="h-3.5 w-44 animate-pulse rounded bg-[#EEF3FF]" />
                          <div className="h-3 w-28 animate-pulse rounded bg-[#F1F5F9]" />
                        </div>
                      </div>
                      <div className="hidden h-6 w-24 animate-pulse rounded-md bg-[#EEF3FF] sm:block" />
                      <div className="hidden h-6 w-36 animate-pulse rounded-md bg-[#F1F5F9] md:block" />
                      <div className="flex items-center gap-2">
                        <div className="h-9 w-20 animate-pulse rounded-md bg-[#EEF3FF]" />
                        <div className="h-9 w-22 animate-pulse rounded-md bg-[#F1F5F9]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DFE7F6] bg-[#F8FAFF]">
                    <img
                      src="/images/Bolt%20Vector.svg"
                      alt="Cobalt Pulse"
                      className="h-6 w-6 object-contain opacity-60"
                    />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-[#070B18]">
                    Nenhum produto encontrado
                  </h3>
                  <p className="mt-1 max-w-sm text-xs text-[#64748B]">
                    O catálogo da API está vazio no momento. Use o formulário acima para cadastrar o primeiro item.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-210 border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#DFE7F6] bg-[#F8FAFF] text-[11px] font-medium uppercase tracking-[0.06em] text-[#64748B]">
                        <th className="px-5 py-3">Produto</th>
                        <th className="px-4 py-3">Categoria</th>
                        <th className="px-4 py-3">Acabamentos & Estoque</th>
                        <th className="px-4 py-3 text-right">Preço</th>
                        <th className="px-4 py-3">Cadastro</th>
                        <th className="px-5 py-3 text-right">Ações</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#DFE7F6]">
                      {products.map((product) => {
                        const variants = product.variants ?? [];
                        const firstImage = variants.find((v) => v.imageURL)?.imageURL;
                        const totalStock = variants.reduce(
                          (sum, variant) => sum + variant.quantity,
                          0
                        );
                        const parsedDate = product.productDate
                          ? new Date(product.productDate)
                          : null;
                        const formattedDate =
                          parsedDate && !Number.isNaN(parsedDate.getTime())
                            ? parsedDate.toLocaleDateString("pt-BR")
                            : "—";

                        const formattedPrice = new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(product.value);

                        const pixPrice = new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(product.value * 0.95);

                        const isEditingRow = editingId === product.id;

                        return (
                          <tr
                            key={product.id}
                            className={`group transition-colors ${
                              isEditingRow
                                ? "bg-[#EEF3FF]/60"
                                : "hover:bg-[#F8FAFF]"
                            }`}
                          >
                            {/* Produto */}
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3.5">
                                {firstImage ? (
                                  <img
                                    src={firstImage}
                                    alt={product.name}
                                    className="h-11 w-11 shrink-0 rounded-lg object-cover ring-1 ring-inset ring-black/10"
                                  />
                                ) : (
                                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0E1528] ring-1 ring-inset ring-white/10">
                                    <img
                                      src="/images/Bolt%20Vector.svg"
                                      alt={product.name}
                                      className="h-5 w-5 object-contain brightness-0 invert"
                                    />
                                  </span>
                                )}

                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="truncate text-sm font-semibold text-[#070B18]">
                                      {product.name}
                                    </span>
                                    {product.badge && (
                                      <span className="shrink-0 rounded bg-[#EEF3FF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#2563EB]">
                                        {product.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-0.5 flex items-center gap-2 text-xs text-[#64748B]">
                                    <span className="font-mono text-[11px] tabular-nums text-[#94A3B8]">
                                      #{String(product.id).padStart(3, "0")}
                                    </span>
                                    {product.description && (
                                      <span className="max-w-56 truncate">
                                        {product.description}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Categoria */}
                            <td className="px-4 py-3.5">
                              <span className="inline-flex rounded-md border border-[#DFE7F6] bg-[#F8FAFF] px-2.5 py-1 text-xs font-medium text-[#334155]">
                                {product.category}
                              </span>
                            </td>

                            {/* Acabamentos & Estoque */}
                            <td className="px-4 py-3.5">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                                      totalStock === 0
                                        ? "bg-red-50 text-red-700"
                                        : totalStock <= 5
                                        ? "bg-amber-50 text-amber-700"
                                        : "bg-emerald-50 text-emerald-700"
                                    }`}
                                  >
                                    <span
                                      className={`h-1.5 w-1.5 rounded-full ${
                                        totalStock === 0
                                          ? "bg-red-500"
                                          : totalStock <= 5
                                          ? "bg-amber-500"
                                          : "bg-emerald-500"
                                      }`}
                                    />
                                    {totalStock === 0
                                      ? "Esgotado"
                                      : `${totalStock} un`}
                                  </span>
                                </div>

                                {variants.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5">
                                    {variants.map((variant) => {
                                      const finishLower =
                                        variant.finish.toLowerCase();
                                      const dotColor =
                                        finishLower.includes("crimson") ||
                                        finishLower.includes("red") ||
                                        finishLower.includes("vermelh")
                                          ? "#E11D48"
                                          : finishLower.includes("chalk") ||
                                            finishLower.includes("white") ||
                                            finishLower.includes("branc")
                                          ? "#E2E8F0"
                                          : finishLower.includes("cobalt") ||
                                            finishLower.includes("blue") ||
                                            finishLower.includes("azul")
                                          ? "#2563EB"
                                          : "#090D16";

                                      return (
                                        <span
                                          key={variant.id}
                                          className="inline-flex items-center gap-1.5 rounded border border-[#DFE7F6] bg-white px-2 py-0.5 text-[11px] text-[#334155]"
                                        >
                                          <span
                                            className="h-2 w-2 rounded-full ring-1 ring-black/15"
                                            style={{ backgroundColor: dotColor }}
                                          />
                                          <span>{variant.finish}</span>
                                          <span className="font-mono text-[10px] tabular-nums text-[#64748B]">
                                            ({variant.quantity})
                                          </span>
                                        </span>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            </td>

                            {/* Preço */}
                            <td className="px-4 py-3.5 text-right">
                              <div className="font-mono text-sm font-semibold tabular-nums text-[#070B18]">
                                {formattedPrice}
                              </div>
                              <div className="font-mono text-[11px] tabular-nums text-[#64748B]">
                                {pixPrice} Pix
                              </div>
                            </td>

                            {/* Data de cadastro */}
                            <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-[#64748B]">
                              {formattedDate}
                            </td>

                            {/* Ações: Editar + Remover */}
                            <td className="px-5 py-3.5 text-right">
                              <div className="inline-flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingId(product.id);
                                    setName(product.name);
                                    setDescription(product.description ?? "");
                                    setCategory(product.category);
                                    setValue(String(product.value));
                                    setBagde(product.badge ?? "");
                                    setError("");
                                    document
                                      .getElementById("admin-product-form")
                                      ?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "center",
                                      });
                                  }}
                                  aria-label={`Editar ${product.name}`}
                                  className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-[color,background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/40 active:scale-[0.97] ${
                                    isEditingRow
                                      ? "border-[#2563EB] bg-[#EEF3FF] text-[#2563EB]"
                                      : "border-[#DFE7F6] bg-white text-[#334155] hover:border-[#2563EB]/40 hover:bg-[#EEF3FF] hover:text-[#2563EB]"
                                  }`}
                                >
                                  <svg
                                    className="h-3.5 w-3.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                                  </svg>
                                  Editar
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDelete(product.id)}
                                  aria-label={`Remover ${product.name}`}
                                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#DFE7F6] bg-white px-3 text-xs font-medium text-[#475569] transition-[color,background-color,border-color,transform] duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30 active:scale-[0.97]"
                                >
                                  <svg
                                    className="h-3.5 w-3.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M3 6h18" />
                                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                    <line x1="10" y1="11" x2="10" y2="17" />
                                    <line x1="14" y1="11" x2="14" y2="17" />
                                  </svg>
                                  Remover
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}