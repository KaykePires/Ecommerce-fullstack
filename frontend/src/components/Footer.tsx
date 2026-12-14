import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-[#DFE7F6] bg-[#EEF3FF]">
      <div className="mx-auto max-w-7xl px-5 py-12 xl:px-0">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M13 2 4.5 13.5h6L9 22l10.5-12h-6L13 2Z" />
                </svg>
              </span>
              <span className="text-base font-bold tracking-tight text-[#070B18]">
                Cobalt Pulse
              </span>
            </Link>
            <p className="text-sm text-[#475569]">
              Periféricos CNC em alumínio e áudio de mesa.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex max-w-sm items-center gap-2 pt-1"
            >
              <input
                type="email"
                placeholder="Seu e-mail para lançamentos"
                className="h-9 flex-1 rounded-md border border-[#C1D0EE] bg-white px-3 text-xs text-[#070B18] placeholder-[#64748B] outline-none focus:border-[#2563EB]"
              />
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-md bg-[#2563EB] px-4 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Inscrever
              </button>
            </form>
          </div>

          <div className="grid grid-cols-3 gap-10 text-xs sm:gap-16">
            {[
              ["Produtos", ["Teclados", "Mouses", "Áudio & DAC", "Acessórios"]],
              ["Suporte", ["Rastrear pedido", "Garantia 2 anos", "Trocas", "Drivers"]],
              ["Empresa", ["Sobre", "Contato", "Privacidade", "Termos"]],
            ].map(([title, links]) => (
              <div key={title as string} className="space-y-2">
                <div className="font-semibold text-[#070B18]">
                  {title as string}
                </div>
                <ul className="space-y-1.5 text-[#475569]">
                  {(links as string[]).map((item) => (
                    <li key={item}>
                      <a
                        href="#catalogo"
                        className="transition hover:text-[#2563EB]"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#C1D0EE] pt-6 text-xs text-[#64748B]">
          <span>© 2026 Cobalt Pulse Hardware</span>
          <span className="font-mono text-[11px]">
            Preços em BRL · Despacho 24h · Garantia direta
          </span>
        </div>
      </div>
    </footer>
  );
}
