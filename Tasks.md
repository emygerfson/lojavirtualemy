# Planejamento Completo - Loja Virtual E-commerce

Este documento detalha o planejamento para a execução do projeto E-commerce (EmyFlix/Loja Virtual) completo.

## Fase 1: Configuração Inicial e Dependências
- [x] 1.1 Criar projeto Next.js 14 (App Router)
- [x] 1.2 Instalar e configurar Tailwind CSS, shadcn/ui e fontes (Inter)
- [x] 1.3 Instalar dependências essenciais: `prisma`, `stripe`, `zustand`, `zod`, `bcrypt`, `lucide-react`

## Fase 2: Banco de Dados e Prisma
- [x] 2.1 Configurar conexão Prisma com PostgreSQL preexistente (Docker - DATABASE_URL no `.env`)
- [x] 2.2 Criar schema do banco baseado no `PRD.md` (Users, Products, Categories, Orders)
- [x] 2.3 Executar as migrations no banco de dados (`npx prisma migrate dev`)
- [x] 2.4 Desenvolver script de Seed (`seed.ts`) para produtos e categorias de exemplo

## Fase 3: Autenticação
- [x] 3.1 Configurar provedor principal de autenticação (Better Auth ou NextAuth)
- [x] 3.2 Implementar hash de senha (bcrypt) no registro local
- [x] 3.3 Desenvolver middlewares para proteção das rotas privadas (Cliente e Admin)

## Fase 4: Desenvolvimento do Backend (APIs)
- [x] 4.1 Implementar endpoints de Produtos (CRUD Admin e Listagem Cliente)
- [x] 4.2 Implementar endpoints de Categorias
- [x] 4.3 Implementar endpoints de Carrinho
- [x] 4.4 Implementar endpoints de Pedidos (Consultas Usuário e CRUD Admin)

## Fase 5: Desenvolvimento da Loja Pública (Frontend)
- [x] 5.1 Desenvolver estrutura de Layout Principal (Header padrão e Footer)
- [x] 5.2 Desenvolver a página Home (`/`) com produtos em destaque
- [x] 5.3 Desenvolver a página de Listagem de Produtos (`/produtos`) com filtros e busca
- [x] 5.4 Desenvolver a página de Detalhe do Produto (`/produtos/[slug]`)
- [x] 5.5 Desenvolver páginas de Autenticação (`/login`, `/cadastro`, `/minha-conta`)

## Fase 6: Carrinho e Checkout (Stripe)
- [x] 6.1 Implementar store local com Zustand (`cart-store.ts`)
- [x] 6.2 Desenvolver a gaveta (CartDrawer) e resumo do Carrinho
- [x] 6.3 Implementar o fluxo base de `/checkout` (Formulário de entrega)
- [x] 6.4 Configurar Stripe Checkout Session e Webhooks para confirmação de pagamento
- [x] 6.5 Desenvolver as páginas de retorno do pagamento (`/checkout/sucesso`, `/checkout/erro`)

## Fase 7: Painel Administrativo (/admin)
- [x] 7.1 **IMPORTANTE**: Criar Layout de Admin com Sidebar e Navbar Própria, **diferente da loja online** (fundo escuro #111111, links: Dashboard, Produtos, Pedidos)
- [x] 7.2 Módulo de Dashboard (`/admin`) listando métricas principais e últimos pedidos
- [x] 7.3 Módulo de Produtos (`/admin/produtos`) com tabela e botões de ação
- [x] 7.4 Módulo de Pedidos (`/admin/pedidos`) visualização e mudança de status do pedido

## Fase 8: Revisão e Entrega
- [x] 8.1 Revisão Geral e teste do fluxo de checkout completo (em dev com mock)
- [x] 8.2 Atualização final do arquivo `Tasks.md` (check em todas as tarefas concluídas)e)
- [ ] 8.3 Atualizar este arquivo (`Tasks.md`) marcando tudo como feito.
