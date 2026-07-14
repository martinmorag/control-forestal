import { prisma } from "@/lib/prisma";

import { KpiCard } from "@/components/panel/KpiCard";
import { InspectionHeader } from "@/components/panel/InspectionHeader";
import { StatusCard } from "@/components/panel/StatusCard";

import {
    average,
    calculatePlantsPerHa,
    calculateQuality,
} from "@/lib/calculations";

import { isCertified } from "@/lib/certification";

export default async function DashboardPage() {

    const inspection = await prisma.inspeccion.findFirst({

        orderBy: {
            createdAt: "desc",
        },

        include: {
            field: true,
            trees: true,
        },

    });

    if (!inspection) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="rounded-xl border bg-white p-10 shadow">
                    <h2 className="text-xl font-semibold">
                        No hay inspecciones cargadas
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Importe un archivo Excel para comenzar.
                    </p>
                </div>
            </div>
        );

    }

    const trees = inspection.trees;

    const avgDAP = average(

        trees
            .filter(t => t.dap !== null)
            .map(t => t.dap!)

    );

    const avgHeight = average(

        trees
            .filter(t => t.totalHeight !== null)
            .map(t => t.totalHeight!)

    );

    const prunedTrees = trees.filter(

        t => t.wasPruned

    );

    const avgPruningHeight = average(

        prunedTrees
            .filter(t => t.pruningHeight !== null)
            .map(t => t.pruningHeight!)

    );

    const plantsPerHa = calculatePlantsPerHa(

        prunedTrees.length,

        trees.length,

        inspection.parcelArea

    );

    const quality = calculateQuality(trees);

    const certified = isCertified(

        quality,

        plantsPerHa,

        avgPruningHeight

    );

    return (

        <div className="min-h-screen bg-slate-50">

            <div className="mx-auto max-w-7xl space-y-8 p-8">

                <InspectionHeader

                    campo={inspection.field.name}

                    lote={inspection.lot}

                    especie={inspection.species}

                    year={inspection.plantingYear}

                    parcel={inspection.parcel}

                    area={inspection.parcelArea}

                />

                <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    <KpiCard
                        title="DAP promedio"
                        value={`${avgDAP.toFixed(1)} cm`}
                    />

                    <KpiCard
                        title="Altura promedio total"
                        value={`${avgHeight.toFixed(1)} m`}
                    />

                    <KpiCard
                        title="Altura promedio de poda"
                        value={`${avgPruningHeight.toFixed(1)} m`}
                    />

                    <KpiCard
                        title="Plantas podadas"
                        value={`${plantsPerHa.toFixed(0)} pl/ha`}
                    />

                    <KpiCard
                        title="Calidad de poda"
                        value={`${quality.toFixed(0)} %`}
                    />

                    <KpiCard
                        title="Parcelas inspeccionadas"
                        value="1"
                    />

                </section>

                <StatusCard

                    certified={certified}

                    quality={quality}

                    plantsPerHa={plantsPerHa}

                    pruningHeight={avgPruningHeight}

                />

            </div>

        </div>

    );

}