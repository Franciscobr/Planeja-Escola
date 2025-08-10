# Planeja Escola

Sistema completo para planejamento e gestão escolar - geração de grades de aula, gestão de professores, disciplinas, turmas e planejamentos pedagógicos.

## 🚀 Tecnologias

- **Frontend:** Next.js 15.4.6 + React + TypeScript + Tailwind CSS
- **Backend:** Next.js API Routes + Prisma ORM
- **Database:** PostgreSQL
- **Autenticação:** JWT + bcryptjs
- **Gerenciamento de Estado:** React Context API

## 📋 Funcionalidades

### ✅ Implementadas
- **Gestão de Professores:** Sistema completo com disponibilidade avançada
- **Gestão de Disciplinas:** Cadastro com áreas de ensino
- **Gestão de Turmas:** Organização por turnos e capacidade
- **Gestão de Áreas de Ensino:** Categorização das disciplinas
- **Sistema de Horários:** Geração automática com algoritmo de otimização
- **Dashboard:** Estatísticas e visualizações

### 🔄 Em Desenvolvimento
- **Planejamentos Pedagógicos:** Sistema de planejamento completo
- **Relatórios Avançados:** Analytics detalhados
- **Sistema de Usuários:** Gestão completa de perfis

## 🛠️ Como usar (local)

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Franciscobr/Planeja--Escola.git
   cd planeja-escola
   ```

2. **Configuração do ambiente:**
   ```bash
   cp .env.example .env
   # Ajuste DATABASE_URL e JWT_SECRET no arquivo .env
   ```

3. **Instale dependências:**
   ```bash
   pnpm install
   ```

4. **Configure o banco de dados:**
   ```bash
   pnpm prisma:generate
   pnpm prisma:migrate
   pnpm prisma:seed
   ```

5. **Execute em desenvolvimento:**
   ```bash
   pnpm dev
   ```

## 📜 Scripts Disponíveis

- `pnpm dev` - Executa em modo desenvolvimento
- `pnpm build` - Build para produção
- `pnpm start` - Executa build de produção
- `pnpm prisma:generate` - Gera cliente Prisma
- `pnpm prisma:migrate` - Executa migrações
- `pnpm prisma:seed` - Popula banco com dados iniciais
- `pnpm test` - Executa testes
- `pnpm format` - Formata código
- `pnpm lint` - Análise de código

## 🚀 Deploy

- **Database:** Supabase (PostgreSQL) - Execute `prisma migrate deploy`
- **Frontend/API:** Vercel - Configure variáveis de ambiente

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── (auth)/            # Rotas de autenticação
│   ├── (main)/            # Páginas principais
│   └── api/               # API Routes
├── components/            # Componentes React
├── lib/                   # Utilitários e configurações
└── server/               # Lógica do servidor

prisma/
├── schema.prisma         # Modelo do banco de dados
├── seed.ts              # Dados iniciais
└── migrations/          # Histórico de migrações
```

## 🎯 Próximos Passos

1. **Implementar modelo Planejamento completo**
2. **Expandir sistema de usuários**
3. **Adicionar validações robustas**
4. **Implementar testes automatizados**
5. **Melhorar performance e otimizações**

## 📝 Notas Técnicas

- Endpoints seguem padrão `{ success, data?, error? }`
- Autenticação via JWT com middleware de proteção
- Sistema de disponibilidade de professores com matriz visual
- Algoritmo de geração de horários com restrições
- Interface responsiva com Tailwind CSS

---

**Desenvolvido para atender às necessidades do SEC-BA (Secretaria de Educação da Bahia)**
