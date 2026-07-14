import * as XLSX from "xlsx";

export function readWorkbook(path: string) {
    return XLSX.readFile(path);
}