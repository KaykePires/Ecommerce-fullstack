import type { ProductRequest, ProductResponse } from "../types/Product"
import client from "./api"


export async function getAllProducts(): Promise<ProductResponse[]> { // (GET) Retornar todos os produtos
    const response = await client.get<ProductResponse[]>("/dashboard/produtos");
    return response.data;
}


export async function getProductById(id: number): Promise<ProductResponse>{ // (GET) Retorna apenas um produto pelo id
    const response = await client.get<ProductResponse>(`/dashboard/produtos/${id}`);
    return response.data;
}

export async function createProduct(data: ProductRequest): Promise<ProductResponse> { // (POST) Enviando um novo produto para o backend
  const response = await client.post<ProductResponse>("/dashboard/produtos", data);
  return response.data;
}


export async function updateProduct(id: number, data: ProductRequest): Promise<ProductResponse>{ // (PUT) Alterando um Produto já existente 
    const response = await client.put<ProductResponse>(`/dashboard/produtos/${id}`, data)
    return response.data
}


export async function deleteProduct(id: number): Promise<void> { // (DELETE) deletando um produto
  await client.delete(`/dashboard/produtos/${id}`);
}



