# 🍔 Alimentae API

API backend do sistema **Alimentae**, responsável por gerenciar comidas, restaurantes, categorias e geolocalização de endereços.

---

## 🚀 Stack utilizada

- Node.js
- Express
- MongoDB + Mongoose
- Cloudinary (upload de imagens)
- Multer (upload multipart/form-data)
- Jest + Supertest (testes automatizados)
- Swagger (documentação da API)
- dotenv (variáveis de ambiente)

---

## 🌐 Integrações externas

### 📍 Brasil API

Utilizada para buscar dados de endereço a partir do CEP.

### 🌍 OpenCage Geocoding API

Utilizada para converter endereços em:

- Latitude
- Longitude

Essas coordenadas são usadas para localização no mapa.

---

## 📦 Funcionalidades principais

### 🍔 Foods (Comidas)

- Criar comida (com imagem)
- Listar comidas
- Atualizar comida
- Deletar comida

---

### 🏪 Restaurants (Restaurantes)

- Criar restaurante
- Listar restaurantes
  > CRUD completo não implementado (somente criação e leitura)

---

### 🗂️ Categories (Categorias)

- Criar categoria
- Atualizar categoria
- Deletar categoria
- Listar categorias

---

### 🗺️ Maps

- Consulta de localização via CEP
- Conversão para coordenadas geográficas

---

## 🔐 Autenticação e permissões

A API possui controle de acesso via **chave administrativa**.

### Regras:

- Qualquer usuário pode fazer `GET`
- Apenas usuários autorizados podem:
  - Criar
  - Atualizar
  - Deletar

### Middleware:

- `adminAuth` valida permissões usando `ADMIN_SECRET`

---

## ☁️ Upload de imagens

As imagens dos alimentos são enviadas via:

- `multipart/form-data`
- Multer (middleware)
- Cloudinary (armazenamento)

---

## 🧠 Arquitetura do projeto

Este projeto segue uma **arquitetura em camadas (Layered Architecture)** baseada em princípios do MVC adaptado para APIs REST.

A estrutura é organizada para separar responsabilidades e facilitar manutenção, escalabilidade e testes.

### 📦 Camadas da aplicação

- **Config**
  Responsável pelas configurações globais do sistema, como:
  - Conexão com MongoDB
  - Configuração do Cloudinary
  - Swagger (documentação)
  - Integrações com APIs externas

- **Controllers**
  Contêm a lógica principal da aplicação, incluindo regras de negócio e manipulação das requisições HTTP.

- **Models**
  Definem os schemas do MongoDB utilizando Mongoose, representando a estrutura dos dados.

- **Routes**
  Responsáveis por definir os endpoints da API e conectar as rotas aos controllers e middlewares.

- **Middleware**
  Funções intermediárias que executam validações, autenticação (adminAuth) e upload de arquivos (Multer).

- **Tests**
  Testes automatizados utilizando Jest e Supertest, cobrindo fluxos de CRUD e integração com o banco de dados.

---

### 🧩 Características da arquitetura

- Arquitetura em camadas (Layered Architecture)
- Estilo MVC adaptado para API REST (sem camada View)
- Separação de responsabilidades (Separation of Concerns)
- Estrutura modular e escalável
- Foco em testes de integração
