-- CreateEnum
CREATE TYPE "SanctionType" AS ENUM ('NONE', 'SP1', 'SP2', 'SP3');

-- CreateEnum
CREATE TYPE "SanctionStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "sanctions" (
    "id" TEXT NOT NULL,
    "nik" TEXT NOT NULL,
    "employee_name" TEXT NOT NULL,
    "violation_year" INTEGER NOT NULL,
    "sanction_type" "SanctionType" NOT NULL,
    "warning_letter_number" TEXT NOT NULL,
    "violation_description" TEXT NOT NULL,
    "status" "SanctionStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sanctions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "sanctions_warning_letter_number_key" ON "sanctions"("warning_letter_number");
