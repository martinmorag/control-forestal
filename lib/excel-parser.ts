import * as XLSX from "xlsx";


export function parsePodaExcel(path: string) {

    const workbook = XLSX.readFile(path);

    const sheet =
        workbook.Sheets[workbook.SheetNames[0]];


    const get = (cell: string) =>
        sheet[cell]?.v ?? null;



    const number = (cell: string) => {

        const value = get(cell);

        if (value === null)
            return null;


        return Number(
            String(value)
                .replace(",", ".")
        );

    };



    const inspection = {

        campo:
            get("C2"),

        especie:
            get("G2"),

        lote:
            get("C3"),

        plantingYear:
            number("G3"),

        date:
            typeof get("C4") === "number"
                ?
                excelDateToJS(get("C4"))
                :
                get("C4"),

        parcel:
            number("G4"),

        parcelArea:
            number("G5")

    };



    const trees = [];


    let row = 8;


    while (true) {
        
        if (
            !number &&
            !get(`B${row}`) &&
            !get(`C${row}`) &&
            !get(`D${row}`)
        ) {
            break;
        }

        const treeNumber = get(`A${row}`);


        if (!treeNumber)
            break;


        const dap = number(`B${row}`);
        const totalHeight = number(`C${row}`);
        const pruning = get(`D${row}`);
        const quality = get(`F${row}`);
        const observation = get(`G${row}`);


        if (
            dap ||
            totalHeight ||
            pruning ||
            quality ||
            observation
        ) {

            trees.push({

                treeNumber: Number(treeNumber),

                dap,

                totalHeight,

                wasPruned:
                    pruning === "Si",

                pruningHeight:
                    number(`E${row}`),

                quality,

                observation

            });

        }


        row++;

    }



    return {
        inspection,
        trees
    };


}

function excelDateToJS(serial: number) {

    const excelEpoch =
        new Date(1899, 11, 30);


    return new Date(
        excelEpoch.getTime()
        +
        serial * 86400000
    );

}