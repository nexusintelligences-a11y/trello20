# Trello Clone - Comprehensive Kanban Board

## Overview
This project is a comprehensive Trello clone, offering advanced collaboration, automation, and personalization features within a Kanban board system. It aims to provide a robust platform for project management, team collaboration, and task organization. The system includes real-time collaboration, voting, notifications, templates, and attachments, designed for an intuitive user experience and high performance.

## Recent Changes (2025-09-30)

### ✅ **Funcionalidade de Datas e Horários Implementada (2025-09-30 17:06)**
- **Componente DateTimePicker criado**: `client/src/components/ui/date-time-picker.tsx`
  - Usa `react-day-picker` com locale pt-BR
  - Inputs para definir hora (0-23) e minuto (0-59)
  - Retorna Date completo com data + hora
  - Botão "Remover" para limpar datas
  - Preview formatado em português
- **CardDetailModal modificado**: Botão "Datas" adicionado na sidebar
  - Popover com DateTimePickers para "Data de Início" e "Data de Prazo"
  - Display das datas formatado em pt-BR
  - Badge "Em Atraso" quando dueDate é anterior à data atual
- **API Integration**: Função `updateCard` conectada ao backend
  - Endpoint PATCH `/api/cards/:id` funcionando
  - Datas enviadas como ISO strings e persistidas no PostgreSQL
  - Sincronização correta ao trocar entre cards
- **Bug de Sincronização Corrigido**: 
  - useEffect usa `value?.getTime()` (timestamp primitivo) como dependência
  - Date objects são clonados para evitar problemas de referência
  - Picker sincroniza corretamente ao abrir cards diferentes
- **Preservação no ZIP**: Todo código está em arquivos .tsx e .ts, funcionalidade 100% preservada

## Recent Changes (2025-09-30)
- **Fresh GitHub Clone Setup - Replit Environment Configured**:
  - Installed all npm dependencies (563 packages)
  - PostgreSQL database connected successfully (using existing DATABASE_URL)
  - Database schema pushed to PostgreSQL using drizzle-kit
  - Seed data created for demo board and user (board-demo, current-user-id) with 15 default labels
  - Dev Server workflow configured and running on port 5000
  - Deployment configured with VM target (build + start scripts)
  - Vite pre-configured with `allowedHosts: true` and `host: 0.0.0.0` for Replit proxy
  - Fixed SSL certificate issue for Neon database connection in development environment
  - **Fixed card creation bug**: Drizzle ORM `.returning()` doesn't work with Neon serverless, returning empty arrays
    - Changed `createCard()` to use raw SQL inserts like `createList()`
    - Cards now created successfully with proper IDs and timestamps
    - Made `description` field optional in insertCardSchema
  - **Fixed label creation and assignment bugs**: Same `.returning()` issue affected labels
    - Changed `createLabel()` and `addCardLabel()` to use raw SQL inserts
    - Labels can now be created and assigned to cards successfully
    - All CRUD operations for labels working correctly
  - Application fully functional with real-time WebSocket collaboration
  - **Fixed critical infinite render loop**: Added useCallback/useMemo to loadBoardData and WebSocket config in Home.tsx
  - **Fixed WebSocket re-subscription loop**: Changed useWebSocket hook to use refs for callbacks instead of dependencies
  - **Fixed Neon database null bug**: Added error handling in getCardsByListId for empty results
  - **FIXED CRITICAL VITE ROUTING BUG**: Vite middleware was intercepting ALL routes including /api/*
    - **Root Cause**: Blanket `app.use(vite.middlewares)` captured API requests before they reached backend routes
    - **Solution**: Implemented regex-based negative lookahead to exclude /api paths
      - Changed middleware registration to: `app.use(/^(?!\/api)/, vite.middlewares)`
      - Added HTML catch-all with same exclusion: `app.get(/^(?!\/api)/, async (req, res, next) => {...})`
      - Added Accept header check to serve HTML only to browsers, not fetch/API calls
    - **Impact**: Lists can now be created successfully, API routes work perfectly
  - **Fixed createList() return bug**: Changed to use nanoid() and proper SQL return for complete data
  - **Fixed redundant API calls in loadBoardData**: Removed duplicate `/api/lists` (404) and simplified fetch logic
    - Removed incorrect `fetch(/api/lists)` that caused 404 errors
    - Cleaned up redundant Promise.all with duplicate board lists fetch
    - Flow now: fetch lists → fetch cards for each list → fetch labels for each card
  - **Lists and cards now working perfectly**: Users can add lists, add cards, and manage labels
  - Application fully functional with real-time collaboration via WebSocket
- **Sistema de Etiquetas Corrigido e Funcional**:
  - **Problema Identificado**: Lists e cards eram criados apenas no estado local do frontend usando timestamps como IDs temporários, sem persistir no banco de dados. Isso causava erro 500 ao tentar adicionar etiquetas aos cards porque os cards não existiam no backend.
  - **Solução Implementada**:
    - Adicionados tipos `ApiList` e `ApiCard` no `client/src/lib/api.ts`
    - Implementadas funções `createList`, `updateList`, `createCard` e `updateCard` no cliente API
    - Modificado `TrelloBoard` para aceitar props `boardId` e `onRefresh`
    - Atualizadas funções `handleAddCard` e `handleAddList` para chamar APIs do backend, criando entidades com UUIDs reais
    - Integração completa entre frontend e backend para persistência de dados
  - **Resultado**: Sistema de etiquetas agora funciona perfeitamente:
    - Cards e lists são criados no banco de dados com UUIDs reais
    - Etiquetas podem ser associadas, editadas e removidas de cards com sucesso
    - LabelManager totalmente funcional com todas as 15 etiquetas padrão personalizáveis
    - Cores HEX customizadas funcionando corretamente
  - **FIXED Label Display Bug - Todas as Cores Funcionando (2025-09-30 16:39)**:
    - **Problema Original**: Etiquetas eram salvas no backend mas não apareciam imediatamente no modal ou no cartão após adicionar
    - **Problema Adicional**: Apenas a primeira etiqueta (Urgente/vermelho) aparecia, outras cores não atualizavam
    - **Causa Raiz**: Estado desatualizado em closure - `cardLabels` era capturado antes do `toggleLabel` atualizar
    - **Solução Final**: Modificado `useCardLabels.toggleLabel` para retornar o array atualizado
      - Hook agora retorna `{ success: boolean; updatedLabels: TrelloLabel[] }`
      - Calcula o array atualizado ANTES de setState e retorna
      - LabelManager usa `updatedLabels` retornado para callback `onLabelsChange`
      - Eliminou problema de closure com estado desatualizado
    - **Resultado**: Todas as cores de etiquetas funcionam perfeitamente, aparecem instantaneamente no modal e cartão

## 🔄 INSTRUÇÕES PARA REIMPORTAÇÃO (IMPORTANTE!)

### Se você baixar este projeto como ZIP e reimportar no Replit:

**Passo a Passo Completo:**

1. **Criar um novo Repl no Replit** importando o ZIP
2. **Provisionar banco de dados PostgreSQL:**
   - No Replit, vá em Tools > Database
   - Crie um novo PostgreSQL database
   - O `DATABASE_URL` será configurado automaticamente
3. **Executar o setup completo com um único comando:**
   ```bash
   npm run setup
   ```
   Este comando irá:
   - Instalar todas as dependências (563 pacotes)
   - Criar as tabelas no banco de dados
   - Popular o banco com dados de exemplo E AS 15 ETIQUETAS PERSONALIZADAS

4. **Iniciar o servidor:**
   - O workflow "Dev Server" será criado automaticamente
   - Ou execute manualmente: `npm run dev`

**⚠️ IMPORTANTE - Preservação das Etiquetas:**
- As **15 etiquetas padrão com cores HEX personalizadas** estão definidas NO CÓDIGO em `server/storage.ts` 
- A função `createDefaultLabelsForBoard()` cria automaticamente as etiquetas quando você roda o seed
- **NUNCA** delete ou modifique a função `createDefaultLabelsForBoard()` em `server/storage.ts`
- **NUNCA** delete o arquivo `server/seed.ts`
- As etiquetas incluem: Urgente, Importante, Concluído, Em Progresso, Bloqueado, Revisão, Bug, Feature, Documentação, Design, Backend, Frontend, Prioridade Alta, Prioridade Média, Prioridade Baixa

**Scripts NPM Disponíveis:**
- `npm run setup` - Setup completo (instala, cria tabelas, popula dados)
- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run db:push` - Apenas sincroniza schema do banco
- `npm run db:seed` - Apenas popula dados de exemplo
- `npm run build` - Build para produção
- `npm run start` - Inicia servidor de produção

## User Preferences
- **Linguagem**: Interface em português brasileiro
- **Estilo de Código**: Functional components com hooks
- **Nomenclatura**: camelCase para variáveis, PascalCase para componentes
- **Formatação**: Prettier + ESLint
- **Debug**: Utilizar logs do servidor via console.log, WebSocket logs para debug de conexão, LSP diagnostics para erros TypeScript e browser console para debug frontend.

## System Architecture

### UI/UX Decisions
The project utilizes Radix UI with Tailwind CSS for accessible and modern UI components (Button, Card, Badge, Avatar, Dialog, Popover, Tooltip, etc.). It supports extensive personalization, including board background customization with solid colors, gradients, Unsplash images, and geometric patterns, all with real-time preview.

### Technical Implementations
The frontend is built with **React 18** and **Vite**, using **TypeScript** for type safety, **Tailwind CSS** + **Radix UI** for styling, **@dnd-kit** for drag & drop, **React Query** for state management, and **Wouter** for routing. Real-time features are handled via the native **WebSocket API**.

The backend is powered by **Express.js** with **PostgreSQL** (Neon) as the database, managed by **Drizzle ORM**. Authentication is handled by **Passport.js** (Local Strategy), and real-time communication uses the **ws library** for WebSockets. Sessions are managed with `express-session` and `connect-pg-simple`.

### Feature Specifications
- **Attachment Manager**: Multiple file uploads, external links, image previews, downloads, and comprehensive management, integrated into `CardDetailModal`.
- **Template Manager**: Reusable card and board templates (featured, team, personal), including predefined options and custom template creation.
- **Voting System**: Positive/negative voting on cards with visual scores, voter lists, and trend indicators, integrated into `CardDetailModal`.
- **Notification Center**: Real-time notifications for mentions, assignments, deadlines, comments, and card movements, integrated into `TrelloHeader`.
- **Permissions Manager**: Four permission levels (Owner, Admin, Member, Observer) with email invitations, role changes, and member removal.
- **Real-time Collaboration**: Persistent WebSocket connection for automatic synchronization, online user indicators, presence tracking, and push notifications.
- **Card Aging**: Visual indicators for card age (New, Normal, Warning, Critical) with configurable badges and tooltips, integrated into `TrelloCard`.
- **Custom Labels**: Dynamic custom label colors using HEX codes, stored and rendered dynamically.

### System Design Choices
- **Database Schema**: Centralized `shared/schema.ts` defines all main tables: `users`, `boards`, `boardMembers`, `lists`, `cards`, `cardVotes`, `attachments`, `notifications`, `cardTemplates`, `boardTemplates`, `comments`, `activities`.
- **Project Structure**: Clear separation between `client/` (frontend), `server/` (backend), and `shared/` (shared code).
- **Authentication & Security**: Passport.js for authentication, persistent PostgreSQL sessions, bcrypt for password hashing, protected backend routes, and Zod for validation.
- **WebSocket Events**: Defined events for `join`, `leave`, `update`, `presence`, `sync`, and `notification`.
- **Card Data Structure**: `TrelloCardData` interface includes `id`, `title`, `description`, `labels`, `members`, `comments`, `attachments`, `location`, `votes`, `checklist`, `dueDate`, `position`, `createdAt`, `attachmentsList`, and `votesList`.
- **Etiquetas Padrão Persistentes**: Etiquetas personalizadas com cores HEX são criadas automaticamente para cada novo board através da função `createDefaultLabelsForBoard()` em `server/storage.ts`. Esta lógica está no CÓDIGO (não no banco de dados), garantindo que as etiquetas sejam preservadas quando o projeto é baixado como ZIP e reimportado. As 15 etiquetas padrão incluem: Urgente, Importante, Concluído, Em Progresso, Bloqueado, Revisão, Bug, Feature, Documentação, Design, Backend, Frontend, Prioridade Alta, Prioridade Média e Prioridade Baixa.

## External Dependencies
- **Frontend**:
    - `react`, `react-dom`
    - `@tanstack/react-query`
    - `@dnd-kit/*`
    - `@radix-ui/*`
    - `date-fns`
    - `lucide-react`
    - `tailwindcss`
- **Backend**:
    - `express`
    - `drizzle-orm`
    - `@neondatabase/serverless` (for PostgreSQL)
    - `passport`, `passport-local`
    - `ws` (WebSocket library)
    - `bcrypt`
- **Deployment & Hosting**:
    - Replit (Node.js, PostgreSQL with `DATABASE_URL`, port 5000)