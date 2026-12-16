import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ProductResponse } from "../types/Product";
import type { ProductVariantResponse } from "../types/ProductVariant";

export interface CartItem { // Produto que será mostrado
  product: ProductResponse;
  variant?: ProductVariantResponse;
  quantity: number;
}

type CartContextType = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  pixTotal: number;
  addToCart: (product: ProductResponse, variant?: ProductVariantResponse) => void; // Adiciona o item ao carrinho
  removeFromCart: (productId: number, variantId?: number) => void; // Remove o item do carrinho
  updateQuantity: (productId: number, quantity: number, variantId?: number) => void; // Atualiza a quantidade do item
  clearCart: () => void; // Limpa o carrinho
};

const CartContext = createContext<CartContextType | undefined>(undefined);

interface cartProviderProp {
  children: ReactNode;
}

export function CartProvider({ children }: cartProviderProp) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("cart"); // Salva os items no localStorage
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0); // Faz o calculo do total de items
  const subtotal = items.reduce((sum, item) => sum + item.product.value * item.quantity, 0); // Calculo de subTotal
  const pixTotal = subtotal * 0.95;

  function addToCart(product: ProductResponse, variant?: ProductVariantResponse) {
    setItems((prev) => {
      const exists = prev.find(
        (item) => item.product.id === product.id && item.variant?.id === variant?.id
      );

      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id && item.variant?.id === variant?.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, variant, quantity: 1 }];
    });
  }

  function removeFromCart(productId: number, variantId?: number) {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variant?.id === variantId)
      )
    );
  }

  function updateQuantity(productId: number, quantity: number, variantId?: number) {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.variant?.id === variantId
          ? { ...item, quantity: quantity }
          : item
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  return (
    <CartContext.Provider // Todos os items que o CartContext vai retornar
      value={{
        items,
        totalItems,
        subtotal,
        pixTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart deve ser utilizado dentro de um CartProvider.");
  }
  return context;
}
