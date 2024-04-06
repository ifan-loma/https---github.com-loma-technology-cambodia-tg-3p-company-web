import { utils, writeFile } from 'xlsx';
import type { WorkBook } from 'xlsx';
import type { JSON2SheetOpts, WritingOptions } from 'xlsx';

const DEF_FILE_NAME = 'excel-list.xlsx';
const DEF_SHEET_NAME = 'sheet';

export interface JsonToSheet<T = any> {
    data: T[];
    header?: T;
    filename?: string;
    sheetName?: string;
    json2sheetOpts?: JSON2SheetOpts;
    write2excelOpts?: WritingOptions;
}

function setColumnWidth(data, worksheet, min = 3) {
    const obj = {};
    worksheet['!cols'] = [];
    data.forEach(item => {
        Object.keys(item).forEach(key => {
            const cur = item[key];
            const length = cur?.length ?? min;
            obj[key] = Math.max(length, obj[key] ?? min);
        });
    });
    Object.keys(obj).forEach(key => {
        worksheet['!cols'].push({
            wch: obj[key],
        });
    });
}

export function jsonToSheetXlsx<T = any>({
    data,
    header,
    filename = DEF_FILE_NAME,
    sheetName = DEF_SHEET_NAME,
    json2sheetOpts = {},
    write2excelOpts = { bookType: 'xlsx' },
}: JsonToSheet<T>) {
    const arrData = [...data];
    if (header) {
        arrData.unshift(header);
        json2sheetOpts.skipHeader = true;
    }
    const worksheet = utils.json_to_sheet(arrData, json2sheetOpts);
    setColumnWidth(arrData, worksheet);
    const workbook: WorkBook = {
        SheetNames: [sheetName],
        Sheets: {
            [sheetName]: worksheet,
        },
    };
    writeFile(workbook, filename, write2excelOpts);
}

export function handleExport(content: any, customFileName: string) {
    const blob = new Blob([content], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8',
    });
    const filename = customFileName + '.xlsx';
    const URL = window.URL || window.webkitURL;
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(objectUrl);
}
export const getAssetsFile = (url: string) => {
    return new URL(`../../assets/images/${url}`, import.meta.url).href;
};
