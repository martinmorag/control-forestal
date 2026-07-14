import { prisma } from "@/lib/prisma";
import { parsePodaExcel } from "@/lib/excel-parser";


async function main() {


    const data =
        parsePodaExcel(
            "./data/Control Calidad de Poda.xlsx"
        );



    const campo =
        await prisma.campo.create({

            data: {
                name: data.inspection.campo,
            }

        });


    if (
        data.inspection.plantingYear === null ||
        data.inspection.parcel === null ||
        data.inspection.parcelArea === null
    ) {
        throw new Error(
            "Missing required inspection fields"
        );
    }

    const inspection =
    
        await prisma.inspeccion.create({

            data: {

                fieldId: campo.id,

                lot: String(data.inspection.lote),

                species: data.inspection.especie,

                plantingYear:
                    data.inspection.plantingYear,

                parcel:
                    data.inspection.parcel,

                parcelArea:
                    data.inspection.parcelArea,

                inspectionDate:
                    new Date(),

                trees: {
                    create:
                        data.trees.map(tree => ({

                            treeNumber:
                                tree.treeNumber,

                            dap:
                                tree.dap,

                            totalHeight:
                                tree.totalHeight,

                            wasPruned:
                                tree.wasPruned,

                            pruningHeight:
                                tree.pruningHeight,

                            quality:
                                tree.quality,

                            observation:
                                tree.observation

                        }))

                }

            }

        });


    console.log(
        "Imported inspection:",
        inspection.id
    );


}


main()
    .catch(console.error)
    .finally(
        () => prisma.$disconnect()
    );