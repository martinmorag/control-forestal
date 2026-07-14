-- CreateEnum
CREATE TYPE "Calidad" AS ENUM ('A', 'B', 'C');

-- CreateTable
CREATE TABLE "Campo" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "company" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Campo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inspeccion" (
    "id" TEXT NOT NULL,
    "fieldId" TEXT NOT NULL,
    "lot" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "plantingYear" INTEGER NOT NULL,
    "parcel" INTEGER NOT NULL,
    "parcelArea" DOUBLE PRECISION NOT NULL,
    "inspectionDate" TIMESTAMP(3) NOT NULL,
    "inspector" TEXT,
    "observations" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inspeccion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Arbol" (
    "id" TEXT NOT NULL,
    "inspectionId" TEXT NOT NULL,
    "treeNumber" INTEGER NOT NULL,
    "dap" DOUBLE PRECISION,
    "totalHeight" DOUBLE PRECISION,
    "wasPruned" BOOLEAN NOT NULL,
    "pruningHeight" DOUBLE PRECISION,
    "quality" "Calidad",
    "observation" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Arbol_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Inspeccion_inspectionDate_idx" ON "Inspeccion"("inspectionDate");

-- CreateIndex
CREATE INDEX "Inspeccion_lot_idx" ON "Inspeccion"("lot");

-- CreateIndex
CREATE INDEX "Arbol_inspectionId_idx" ON "Arbol"("inspectionId");

-- AddForeignKey
ALTER TABLE "Inspeccion" ADD CONSTRAINT "Inspeccion_fieldId_fkey" FOREIGN KEY ("fieldId") REFERENCES "Campo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Arbol" ADD CONSTRAINT "Arbol_inspectionId_fkey" FOREIGN KEY ("inspectionId") REFERENCES "Inspeccion"("id") ON DELETE CASCADE ON UPDATE CASCADE;
