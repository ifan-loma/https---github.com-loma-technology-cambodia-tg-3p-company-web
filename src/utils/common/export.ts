import type { JSON2SheetOpts, WorkBook, WritingOptions } from 'xlsx';
import { utils, writeFile } from 'xlsx';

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
    writeFile(workbook, filename + '.xlsx', write2excelOpts);
}

export function handleExport(content: any, customFileName: string) {
    const blob = new Blob([content], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8',
    });
    const filename = customFileName;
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

/**
 * 导出 excel 文件
 * @param array JSON 数组
 * @param sheetName 第一张表名
 * @param fileName 文件名
 */
export function getExcelFromJson(array: any[], fileName = 'example.xlsx', sheetName = 'sheet1'): void {
    const jsonWorkSheet = utils.json_to_sheet(array);
    const workBook: WorkBook = {
        SheetNames: [sheetName],
        Sheets: {
            [sheetName]: jsonWorkSheet,
        },
    };
    return writeFile(workBook, fileName);
}
