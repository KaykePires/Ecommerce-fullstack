import type { ProductVariantResponse } from './ProductVariant';

export interface ProductResponse{
    id: number;
    name: string;
    description: string;
    category: string
    value: number;
    badge: string | null; 
    productDate: string;
    variants: ProductVariantResponse[]; 
}


export interface ProductRequest{
    name: string;
    description: string;
    category: string;
    value: number;
    badge: string | null;

}

