import { useCallback, useEffect, useMemo, useState } from "react";
import type { ProductResponse } from "../../../types/Product";
import { getAllProducts } from "../../../services/productService";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "../../Header";
import { HeroSection } from "./HeroSection";
import { CategoryStrip } from "./CategoryStrip";
import { CatalogSection } from "./CatalogSection";
import { EngineeringBand } from "./EngineeringBand";
import { Footer } from "../../Footer";

export function Home() {
  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [cartCount, setCartCount] = useState(0);

  const handleRetry = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const listItems = await getAllProducts();
      setProducts(listItems);
    } catch {
      setError("Não foi possível carregar os produtos da API no momento.");
    } finally {
      setLoading(false);
    }
  }, []);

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

  const categories = useMemo(
    () => [
      "Todos",
      ...Array.from(
        new Set(products.map((product) => product.category).filter(Boolean))
      ),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "Todos" || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, search, selectedCategory]);

  function handleAddToCart() {
    setCartCount((prev) => prev + 1);
  }

  return (
    <div className="min-h-screen w-full bg-[#F8FAFF] font-sans text-[#070B18]">
      <AnnouncementBar />
      <Header
        search={search}
        onSearchChange={setSearch}
        cartCount={cartCount}
      />

      <main>
        <HeroSection
          featuredProduct={products[0]}
          totalProducts={products.length}
        />

        <CategoryStrip
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <CatalogSection
          products={filteredProducts}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          search={search}
          onSearchChange={setSearch}
          loading={loading}
          error={error}
          onRetry={handleRetry}
          onAddToCart={handleAddToCart}
        />

        <EngineeringBand />
      </main>

      <Footer />
    </div>
  );
}
