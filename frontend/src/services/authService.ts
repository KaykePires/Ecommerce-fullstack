import type { LoginRequest, RegisterRequest, LoginResponse, RegisterResponse } from "../types/Auth"
import client from "./api"

export async function login(data: LoginRequest): Promise<LoginResponse>{ // (POST) Envia o JSON para o backend
    const response = await client.post<LoginResponse>("/auth/login", data);
    return response.data;
}

export async function register(data: RegisterRequest): Promise<RegisterResponse>{ 
    const response = await client.post<RegisterResponse>("/auth/register", data);
    return response.data;
}



