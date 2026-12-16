import  { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ProductResponse } from "../../../types/Product";
import { getProductById } from "../../../services/productService";
import { Footer } from "../../Footer";
import { ProductDetailHeader } from "./ProductDetailHeader";
import { ProductGallery } from "./ProductGallery";
import { ProductPurchasePanel } from "./ProductPurchasePanel";
import { ProductDetailError, ProductDetailSkeleton,} from "./ProductDetailStates";



export function ProductDetailPage (){
    const [product, setProduct] =  useState<ProductResponse | null>(null);
    const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { id } = useParams<{ id: string }>();
    const productId = Number(id);


      useEffect(() => { 
        async function ProductDetail(){
        if (Number.isNaN(productId)) {
        setError("ID inválido.");
        setLoading(false);
        return;
        }

       try {

        const data = await getProductById(productId)
        setProduct(data)
       
        
       } catch {
          setError("Produto não encontrado.");
        }finally{
            setLoading(false)
       } 
    }

        ProductDetail()



  	}, [productId] ); 
  if (loading) return <ProductDetailSkeleton />;
  if (error || !product) {
    return <ProductDetailError message={error || "Produto não encontrado."} />;
  }

  const variants = product.variants ?? [];

  return (
    <div className="min-h-screen w-full bg-[#F8FAFF] font-sans text-[#070B18] antialiased">
      <ProductDetailHeader
        category={product.category}
        productName={product.name}
      />

      <main className="mx-auto max-w-7xl px-5 py-8 lg:py-12 xl:px-0">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <ProductGallery
            product={product}
            variants={variants}
            selectedVariantIndex={selectedVariantIndex}
            onSelectVariant={setSelectedVariantIndex}
          />

          <ProductPurchasePanel
            product={product}
            variants={variants}
            selectedVariantIndex={selectedVariantIndex}
            onSelectVariant={setSelectedVariantIndex}
          />
        </div>
      </main>

      <Footer />
    </div>
  );

  
}

