-- CreateTable
CREATE TABLE "ArchivoImportado" (
    "id" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "inspectionId" TEXT NOT NULL,

    CONSTRAINT "ArchivoImportado_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ArchivoImportado" ADD CONSTRAINT "ArchivoImportado_inspectionId_fkey" FOREIGN KEY ("inspectionId") REFERENCES "Inspeccion"("id") ON DELETE CASCADE ON UPDATE CASCADE;
