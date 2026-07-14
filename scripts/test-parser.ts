import { parsePodaExcel } from "../lib/excel-parser";


const result = parsePodaExcel(
    "./data/Control Calidad de Poda.xlsx"
);


console.log(
    JSON.stringify(result, null, 2)
);