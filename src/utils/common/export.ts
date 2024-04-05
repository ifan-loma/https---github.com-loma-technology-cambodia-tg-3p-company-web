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
