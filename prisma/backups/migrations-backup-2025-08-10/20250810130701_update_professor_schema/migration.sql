/*
  Warnings:

  - You are about to drop the column `nome` on the `Professor` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[cpf]` on the table `Professor` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `nomeCompleto` to the `Professor` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."Sexo" AS ENUM ('M', 'F', 'OUTRO');

-- CreateEnum
CREATE TYPE "public"."StatusProfessor" AS ENUM ('ATIVO', 'INATIVO', 'LICENCA', 'AFASTADO');

-- AlterTable
ALTER TABLE "public"."Professor" DROP COLUMN "nome",
ADD COLUMN     "cargaHorariaMaximaSemana" INTEGER NOT NULL DEFAULT 40,
ADD COLUMN     "cep" TEXT,
ADD COLUMN     "cpf" TEXT,
ADD COLUMN     "dataAdmissao" TIMESTAMP(3),
ADD COLUMN     "dataNascimento" TIMESTAMP(3),
ADD COLUMN     "diasDisponiveis" "public"."DiaSemana"[],
ADD COLUMN     "endereco" TEXT,
ADD COLUMN     "especializacao" TEXT,
ADD COLUMN     "formacao" TEXT,
ADD COLUMN     "horariosIndisponiveis" JSONB,
ADD COLUMN     "nomeCompleto" TEXT NOT NULL,
ADD COLUMN     "observacoes" TEXT,
ADD COLUMN     "preferenciaSalas" TEXT,
ADD COLUMN     "sexo" "public"."Sexo",
ADD COLUMN     "status" "public"."StatusProfessor" NOT NULL DEFAULT 'ATIVO',
ADD COLUMN     "telefone" TEXT,
ADD COLUMN     "turnosDisponiveis" "public"."Turno"[],
ALTER COLUMN "tempoEscolaMeses" SET DEFAULT 0,
ALTER COLUMN "jornadaSemanal" SET DEFAULT 40;

-- CreateIndex
CREATE UNIQUE INDEX "Professor_cpf_key" ON "public"."Professor"("cpf");
