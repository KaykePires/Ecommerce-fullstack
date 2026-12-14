export type UserRole = "ROLE_ADMIN" | "ROLE_USER";

export interface JwtPayload {
  userId: number;
  sub: string;
  role: UserRole;
  exp: number;
  iat: number;
}

export interface AuthUser {
  userId: number;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterResponse {
  name: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}
