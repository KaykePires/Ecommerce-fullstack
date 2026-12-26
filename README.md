# E-commerce Full-Stack

![Java](https://img.shields.io/badge/Java-25-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle_DB-F80000?style=for-the-badge&logo=oracle&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Aplicação **E-commerce Full-Stack** para uma loja de periféricos e hardware CNC (**Cobalt Pulse**), construída em arquitetura **monorepo** com API REST em **Java + Spring Boot + Oracle Database** e interface SPA em **React + TypeScript + Tailwind CSS**.

O projeto cobre o ciclo completo de uma loja moderna: autenticação stateless com **JWT**, controle de acesso por perfil (`ROLE_USER` e `ROLE_ADMIN`), catálogo dinâmico com variantes de acabamento, carrinho de compras persistido, página de detalhes do produto e painel administrativo com CRUD completo.

---

## 📑 Índice

- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Modelagem do Banco de Dados](#️-modelagem-do-banco-de-dados)
- [Endpoints da API](#-endpoints-da-api)
- [Rotas do Front-end](#-rotas-do-front-end)
- [Como Rodar Localmente](#-como-rodar-localmente)
- [Testes](#-testes)
- [Roadmap](#-roadmap)

---

## ✨ Funcionalidades


### 🛍️ Vitrine & Experiência do Cliente
- **Catálogo dinâmico:** listagem de produtos consumindo a API REST com busca por texto e filtro por categoria.
- **Variantes & Acabamentos (`1:N`):** seleção de acabamento/cor direto no card e na página de detalhes (`/produto/:id`), atualizando imagem e estoque disponível.
- **Cálculo de desconto no Pix:** exibição automática do preço cheio e do valor com **5% off no Pix**.
- **Carrinho de compras (`/carrinho`):** gerenciamento global via Context API (`CartContext`) para adicionar, remover, alterar quantidades e limpar itens.
- **Autenticação completa:** cadastro (`/register`), login (`/login`) e persistência de sessão via JWT com checagem de expiração (`AuthContext`).

### 🔐 Painel Administrativo (`/admin`)
- **Proteção dupla de acesso:** rota protegida no front-end (`AdminRoute`) **e** blindada no back-end via Spring Security (`.hasRole("ADMIN")`).
- **Métricas de inventário:** total de SKUs ativos, categorias, variantes cadastradas, estoque total e valor estimado em inventário.
- **CRUD completo de produtos:** listagem detalhada, criação (`POST`), edição (`PUT`) e exclusão (`DELETE`) refletindo em tempo real na tabela e no Oracle.

---

## 🛠️ Tecnologias Utilizadas

### Back-end (`api/`)
| Tecnologia | Uso no projeto |
|---|---|
| **Java 25** | Linguagem principal da API |
| **Spring Boot 4.2** | Base da aplicação REST |
| **Spring Security** | Autenticação stateless, CORS e autorização por roles (`ROLE_ADMIN` / `ROLE_USER`) |
| **Auth0 `java-jwt` 4.6** | Geração e validação de tokens JWT (HMAC256) |
| **Spring Data JPA / Hibernate** | Mapeamento ORM (`User`, `Product`, `ProductVariant`) |
| **Jakarta Bean Validation** | Validação automática de DTOs de entrada (`@Valid`, `@NotBlank`, `@Positive`, `@Size`) |
| **Lombok** | Redução de boilerplate nas entidades e DTOs |
| **SpringDoc OpenAPI (Swagger)** | Documentação interativa dos endpoints |
| **JUnit 5 + Mockito** | Testes unitários da camada de serviço |

### Front-end (`frontend/`)
| Tecnologia | Uso no projeto |
|---|---|
| **React 19 + TypeScript** | Interface componentizada e tipagem estática |
| **Vite 8** | Bundler e servidor de desenvolvimento |
| **Tailwind CSS v4** | Estilização utilitária e responsiva |
| **React Router v7** | Roteamento SPA, rotas dinâmicas (`/produto/:id`) e guarda de rota (`AdminRoute`) |
| **Axios** | Cliente HTTP com interceptor automático para envio do header `Authorization: Bearer <token>` |
| **Context API** | Gerenciamento de estado global (`AuthContext` e `CartContext`) |
| **`jwt-decode`** | Leitura do payload do JWT (`userId`, `sub`, `role`, `exp`) para controle de interface |
| **Lucide React** | Biblioteca de ícones |

### Banco de Dados & Ferramentas
- **Oracle Database (`ojdbc17`)** — persistência relacional com `IDENTITY`, `FOREIGN KEY` e `CHECK` constraints
- **Postman** — coleção pronta de testes de API em `postman/`
- **Figma** — prototipação da identidade visual e layout

---

## 📁 Estrutura do Projeto


```text
Ecommerce-fullstack/
├── api/                                # Back-end Spring Boot (porta 8080)
│   ├── src/main/java/br/com/Ecommerce/
│   │   ├── config/                     # SecurityConfig, SecurityFilter, TokenConfig, AuthConfig
│   │   ├── controller/                 # AuthController, ProductController, TestController
│   │   ├── dto/                        # request/ e response/ (records com Bean Validation)
│   │   ├── entity/                     # User, Product, ProductVariant (1:N)
│   │   ├── enums/                      # Role (ROLE_ADMIN, ROLE_USER)
│   │   ├── repository/                 # UserRepository, ProductRepository
│   │   └── service/                    # ProductService (regras de negócio e mapeamento DTO)
│   ├── src/main/resources/
│   │   └── application.properties
│   └── src/test/java/br/com/Ecommerce/ # Testes unitários (JUnit 5 + Mockito)
│
├── frontend/                           # Front-end React + Vite + TS (porta 5173)
│   ├── public/images/                  # Imagens estáticas servidas em /images/...
│   └── src/
│       ├── components/                 # Header, Footer, ProtectedRoute e páginas
│       │   └── pages/                  # Homepage/, CatalogPage/, CartPage/, Adminpage/, LoginPage, RegisterPage
│       ├── contexts/                   # AuthContext e CartContext
│       ├── services/                   # api.ts (Axios + interceptor), authService, productService
│       └── types/                      # Contratos TypeScript (Auth, Product, ProductVariant)
│
├── postman/                            # Coleção Postman pronta para importar e testar
│   └── crimson-rose-ecommerce-api.postman_collection.json
└── README.md
```

---

## 🗄️ Modelagem do Banco de Dados

O banco **Oracle** utiliza 3 tabelas principais com integridade referencial e validações no nível do banco:

- **`USERS`** — credenciais com senha criptografada em **BCrypt** e coluna `ROLE` (`'ROLE_USER'` ou `'ROLE_ADMIN'`).
- **`PRODUCT`** — catálogo base com `CHECK (VALUE > 0)` e `CHECK (BADGE IN ('Novo', 'Promoção', 'Destaque'))`.
- **`PRODUCT_VARIANT`** — relacionamento **1:N** com `PRODUCT` (`PRODUCT_ID` → `PRODUCT.PRODUCT_ID`), armazenando acabamento (`FINISH`), estoque (`QUANTITY >= 0`) e imagem (`IMAGE_URL`).

<details>
<summary>📄 Ver script SQL de criação das tabelas (Oracle)</summary>

```sql
CREATE TABLE USERS (
    ID NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    NAME VARCHAR2(100) NOT NULL,
    EMAIL VARCHAR2(120) NOT NULL UNIQUE,
    PASSWORD_HASH VARCHAR2(255) NOT NULL,
    ROLE VARCHAR2(20) DEFAULT 'ROLE_USER' NOT NULL,
    CREATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CHECK (ROLE IN ('ROLE_USER', 'ROLE_ADMIN'))
);

CREATE TABLE PRODUCT (
    PRODUCT_ID NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    NAME VARCHAR2(75) NOT NULL,
    DESCRIPTION VARCHAR2(120) NOT NULL,
    CATEGORY VARCHAR2(100) NOT NULL,
    VALUE NUMBER(7, 2) NOT NULL,
    BADGE VARCHAR2(20),
    DATE_CREATED TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CHECK (BADGE IN ('Novo', 'Promoção', 'Destaque')),
    CHECK (VALUE > 0)
);

CREATE TABLE PRODUCT_VARIANT (
    ID NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    PRODUCT_ID NUMBER NOT NULL,
    FINISH VARCHAR2(50) NOT NULL,
    QUANTITY NUMBER NOT NULL,
    IMAGE_URL VARCHAR2(500) NOT NULL,
    CHECK (QUANTITY >= 0),
    CONSTRAINT PRODUCT_ID_FOREIGN
        FOREIGN KEY (PRODUCT_ID)
        REFERENCES PRODUCT (PRODUCT_ID)
);
```

Para promover um usuário cadastrado a administrador:

```sql
UPDATE USERS SET ROLE = 'ROLE_ADMIN' WHERE EMAIL = 'seu-email@exemplo.com';
COMMIT;
```

</details>

---

## 🔌 Endpoints da API

Base URL local: `http://localhost:8080`

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| `POST` | `/auth/register` | Público | Cadastra novo usuário (`ROLE_USER` por padrão) |
| `POST` | `/auth/login` | Público | Autentica usuário e retorna token JWT |
| `GET` | `/dashboard/produtos` | Público | Lista todos os produtos com suas variantes |
| `GET` | `/dashboard/produtos/{id}` | Público | Retorna detalhes de um produto por ID |
| `POST` | `/dashboard/produtos` | `ROLE_ADMIN` | Cadastra um novo produto |
| `PUT` | `/dashboard/produtos/{id}` | `ROLE_ADMIN` | Atualiza dados de um produto existente |
| `DELETE` | `/dashboard/produtos/{id}` | `ROLE_ADMIN` | Remove um produto pelo ID |
| `GET` | `/test` | Autenticado | Endpoint de validação de token JWT |

- **Swagger UI:** `http://localhost:8080/swagger-ui.html` (com a API rodando)
- **Postman:** importe o arquivo `postman/crimson-rose-ecommerce-api.postman_collection.json` — as requisições de login já salvam os tokens automaticamente nas variáveis da coleção.

---

## 🗺️ Rotas do Front-end

| Rota | Página | Acesso |
|---|---|---|
| `/` | Vitrine / Home (`HomePage`) | Público |
| `/produto/:id` | Detalhes do produto e acabamentos (`ProductDetailPage`) | Público |
| `/carrinho` | Sacola de compras (`CartPage`) | Público |
| `/login` | Autenticação (`LoginPage`) | Público |
| `/register` | Criação de conta (`RegisterPage`) | Público |
| `/admin` | Painel administrativo e CRUD (`AdminPage`) | `ROLE_ADMIN` |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- **Java 25** (JDK 25 configurado no `JAVA_HOME`)
- **Node.js 20+** e **npm**
- Instância **Oracle Database** acessível

### 1. Clonar o repositório
```bash
git clone https://github.com/KaykePires/Ecommerce-fullstack.git
cd Ecommerce-fullstack
```

### 2. Configurar as variáveis de ambiente

> ⚠️ **Segurança:** nunca versionar arquivos `.env` reais (eles já estão protegidos no `.gitignore`).

Crie o arquivo `api/.env`:
```properties
DATABASE_URL=jdbc:oracle:thin:@//SEU_HOST:1521/SEU_SERVICO
USERNAME_DB=SEU_USUARIO
PASSWORD_DB=SUA_SENHA
JWT_TOKEN_SECURITY=SUA_CHAVE_SECRETA_256_BITS_AQUI
```

Crie o arquivo `frontend/.env`:
```env
VITE_API_URL=http://localhost:8080
```

### 3. Executar o Back-end (Spring Boot)
```powershell
cd api
.\mvnw.cmd spring-boot:run
```
A API ficará disponível em `http://localhost:8080`.

### 4. Executar o Front-end (React + Vite)
Em outro terminal:
```powershell
cd frontend
npm install
npm run dev
```
A aplicação abrirá em `http://localhost:5173`.

---

## 🧪 Testes

### Back-end (JUnit 5 + Mockito)
Os testes unitários da camada de serviço validam cenários de sucesso e exceção sem depender de conexão externa com o Oracle:

```powershell
cd api
.\mvnw.cmd test -Dtest=ProductServiceTest
```

### Front-end (checagem de tipos TypeScript)
```powershell
cd frontend
npx tsc -b --noEmit
```

---

## 📌 Roadmap


- [x] API REST com Spring Boot, Oracle DB e Spring Data JPA
- [x] Autenticação JWT stateless e autorização por perfil (`ROLE_USER` / `ROLE_ADMIN`)
- [x] Coleção Postman automatizada e documentação Swagger
- [x] Vitrine responsiva com busca, filtro por categoria e seleção de acabamentos
- [x] Página de detalhes do produto (`/produto/:id`)
- [x] Painel administrativo protegido (`/admin`) com CRUD completo
- [x] Carrinho de compras com Context API (`/carrinho`)
- [ ] Testes unitários iniciais com JUnit 5 + Mockito (`ProductServiceTest`)
- [ ] Cadastro e edição de variantes/imagens diretamente pelo painel `/admin`
- [ ] Persistência do carrinho no `localStorage` e fluxo de finalização de pedido (`ORDERS`)
- [ ] Ampliação da cobertura de testes unitários e de segurança (`MockMvc`)
