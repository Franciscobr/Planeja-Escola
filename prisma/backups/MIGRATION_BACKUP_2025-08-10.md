# BACKUP DAS MIGRAÇÕES - PLANEJA ESCOLA
**Data:** 10/08/2025  
**Versão:** v1.0 - Estado inicial do banco de dados

## 📁 Estrutura de Migrações

### 🔹 Migration 1: `20250809141525_init`
**Arquivo:** `20250809141525_init/migration.sql`  
**Descrição:** Migração inicial do sistema  
**Data:** 09/08/2025 às 14:15:25

**Conteúdo:** Criação da estrutura básica do banco com todos os modelos principais.

### 🔹 Migration 2: `20250810130701_update_professor_schema`
**Arquivo:** `20250810130701_update_professor_schema/migration.sql`  
**Descrição:** Atualização do schema de professores  
**Data:** 10/08/2025 às 13:07:01

**Conteúdo:** Refinamentos e ajustes no modelo Professor.

## 📊 Estado Atual do Banco

### ✅ Tabelas Implementadas:
- **users** - Sistema de usuários
- **professores** - Gestão completa de professores
- **areas_ensino** - Áreas de conhecimento
- **disciplinas** - Disciplinas escolares
- **turmas** - Turmas escolares
- **horarios** - Sistema de horários
- **professor_disciplinas** - Relacionamento N:N
- **professor_areas_ensino** - Relacionamento N:N
- **turma_disciplinas** - Relacionamento N:N
- **dias_ac** - Atividades complementares

### 🔄 Relacionamentos Ativos:
- Professor ↔ Disciplina (N:N)
- Professor ↔ AreaEnsino (N:N)
- Turma ↔ Disciplina (N:N)
- Disciplina → AreaEnsino (N:1)
- Horario → Professor, Disciplina, Turma (N:1)

### 📈 Campos Especiais:
- **Professor.disponibilidade** (JSON) - Sistema de matriz de disponibilidade
- **Professor.restricoes** (JSON) - Restrições especiais
- **Professor.prioridades** (JSON) - Configurações de prioridade
- **Professor.dataAdmissao** - Renomeado para dataIngressoEscola
- **Professor.matricula** - Campo obrigatório único

## 🎯 Próximas Migrações Planejadas

### 📋 Modelo Planejamento (Futuro):
```sql
-- Migration futura para sistema de planejamentos
CREATE TABLE planejamentos (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR NOT NULL,
  disciplina_id INTEGER REFERENCES disciplinas(id),
  periodo VARCHAR NOT NULL,
  ano_letivo INTEGER NOT NULL,
  objetivos TEXT,
  conteudos TEXT,
  metodologia TEXT,
  status VARCHAR DEFAULT 'PENDENTE',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 🔗 Relacionamento User ↔ Professor (Futuro):
```sql
-- Migration futura para vincular usuários com professores
ALTER TABLE professores ADD COLUMN user_id INTEGER REFERENCES users(id);
```

## 🛡️ Backup Strategy

1. **Backup do Schema:** ✅ Realizado
2. **Backup das Migrações:** ✅ Realizado  
3. **Branch de Backup:** ✅ Criada (`backup/schema-prisma-initial`)
4. **Documentação:** ✅ Completa

## 📝 Comandos de Restauração

```bash
# Para restaurar este backup:
cp prisma/backups/schema-backup-2025-08-10.prisma prisma/schema.prisma

# Regenerar cliente Prisma:
pnpm prisma generate

# Verificar diferenças:
pnpm prisma db diff

# Aplicar migrações se necessário:
pnpm prisma migrate deploy
```

---

**⚠️ IMPORTANTE:** Este backup representa o estado estável do sistema antes de implementar o modelo Planejamento e outras expansões futuras.
