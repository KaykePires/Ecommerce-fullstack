import type { ProductResponse } from "../../../types/Product";

interface CategoryStripProps {
  products: ProductResponse[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const FALLBACK_CATEGORIES = [
  { name: "Teclados", sub: "Switches ópticos CNC" },
  { name: "Mouse", sub: "Ultraleve 49 g wireless" },
  { name: "Áudio", sub: "DAC 32-bit e headsets" },
  { name: "Acessórios", sub: "Cabos, keycaps e desk" },
];

export function CategoryStrip({
  products,
  selectedCategory,
  onSelectCategory,
}: CategoryStripProps) {
  const countsByCategory = products.reduce<Record<string, number>>(
    (acc, item) => {
      if (item.category) {
        acc[item.category] = (acc[item.category] ?? 0) + 1;
      }
      return acc;
    },
    {}
  );

  const dynamicList = Object.entries(countsByCategory)
    .slice(0, 4)
    .map(([name, count]) => ({
      name,
      sub: `${count} ${count === 1 ? "produto" : "produtos"}`,
    }));

  const items = dynamicList.length > 0 ? dynamicList : FALLBACK_CATEGORIES;

  return (
    <section id="categorias" className="border-y border-[#DFE7F6] bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#DFE7F6] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x xl:px-0">
        {items.map((cat, idx) => {
          const active = selectedCategory === cat.name;
          return (
            <a
              key={cat.name}
              href="#catalogo"
              onClick={() => onSelectCategory(active ? "Todos" : cat.name)}
              className={`group flex items-center justify-between py-5 transition lg:px-6 lg:first:pl-0 lg:last:pr-0 ${
                active ? "bg-[#EEF3FF]/60" : "hover:bg-[#F8FAFF]"
              }`}
            >
              <div>
                <div className="font-mono text-[10.5px] font-medium text-[#2563EB]">
                  {String(idx + 1).padStart(2, "0")} /
                </div>
                <div className="text-[15px] font-bold text-[#070B18]">
                  {cat.name}
                </div>
                <div className="text-xs text-[#64748B]">{cat.sub}</div>
              </div>
              <span className="text-base font-medium text-[#2563EB] transition group-hover:translate-x-1">
                →
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
