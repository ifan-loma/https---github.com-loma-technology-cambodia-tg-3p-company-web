import { type DialogReactive } from 'naive-ui';

import { cloneDeep } from 'lodash-es';

import { handleExport } from '@/utils';

interface pageType {
    pageNum?: number;
    pageSize?: number;
    orderField?: string;
    orderType?: number | string;
}

interface handleOptions {
    event: string;
    asyncFunction: (params) => Promise<any>;
    text: string;
    successText: string;
}

type paramsType<T> = T & pageType;

export default function useList<T, k, U = any>({
    params,
    queryMethod,
    key,
    rangeOptions,
    handleOptions,
    isInit = true,
    exportMethod,
    totalKey,
    subtotalKey,
}: {
    params: Ref<paramsType<T>>;
    isInit?: boolean;
    queryMethod: Function;
    exportMethod?: Function;
    key?: string;
    rangeOptions?: string[];
    handleOptions?: handleOptions[];
    totalKey?: string;
    subtotalKey?: string;
}) {
    const initData = cloneDeep(params.value);

    const { t } = useI18n();

    const dataList = ref<k[]>([]);
    const tableLoading = ref(false);
    const searchLoading = ref(false);
    const resetLoading = ref(false);
    const exportLoading = ref(false);
    const range = ref<any>(null);
    const curItemdetail = ref<Partial<k>>({});
    const showModel = ref(false);
    const handleMap: any = {};
    const total = ref<U>();
    const subtotal = ref<U>();

    const pagination = reactive({
        page: 1,
        pageSize: 20,
        showSizePicker: true,
        pageSizes: [20, 50, 100],
        itemCount: 0,
        onUpdatePage: (page: number) => {
            pagination.page = page;
            params.value.pageNum = page;
            getData();
        },
        onUpdatePageSize: (pageSize: number) => {
            pagination.pageSize = pageSize;
            pagination.page = 1;
            params.value.pageNum = 1;
            params.value.pageSize = pageSize;
            getData();
        },
    });

    const rowKey = (row: any) => row[key || 'id'];

    const getData = async () => {
        tableLoading.value = true;
        try {
            const { datas } = await queryMethod({
                params: params.value,
            });
            if (params.value.pageNum) {
                //分页
                if (subtotalKey) {
                    subtotal.value = datas[subtotalKey] || {};
                }
                if (totalKey) {
                    dataList.value = datas.pageResult.data;
                    pagination.itemCount = datas.pageResult.count;
                    total.value = datas[totalKey] || {};
                } else {
                    dataList.value = datas.data ? datas.data : [];
                    pagination.itemCount = datas ? datas.count : 0;
                }
            } else {
                //不分页
                dataList.value = datas ? datas : [];
            }
        } finally {
            tableLoading.value = false;
        }
    };

    const handleQuery = async () => {
        searchLoading.value = true;
        pagination.page = 1;
        if (params.value.pageNum) {
            params.value.pageNum = 1;
        }
        try {
            await getData();
        } finally {
            searchLoading.value = false;
        }
    };

    const handleReset = async (event?: any, Params?: paramsType<T>) => {
        resetLoading.value = true;
        try {
            range.value = null;
            params.value = Params || cloneDeep(initData);
            pagination.page = 1;
            pagination.pageSize = 20;
            curItemdetail.value = {} as any;
            await getData();
        } finally {
            resetLoading.value = false;
        }
    };

    const handleExporttable = async (fileName: string) => {
        if (!exportMethod) return;

        exportLoading.value = true;
        try {
            const { datas } = await exportMethod({ params: params.value, responseType: 'blob' });
            handleExport(datas, fileName);
        } finally {
            exportLoading.value = false;
        }
    };

    const initHandleEvent = () => {
        if (handleOptions) {
            handleOptions?.forEach(item => {
                if (item) {
                    handleMap[item.event] = async params => {
                        const dialog = window.$dialog?.error({
                            title: t('tip'),
                            content: item.text + '?',
                            positiveText: t('confirm_'),
                            negativeText: t('cancel'),
                            onPositiveClick: async () => {
                                dialog.loading = true;
                                try {
                                    item.asyncFunction(params).then(() => {
                                        window.$notification?.success({ title: t(item.successText), duration: 1000 });
                                        getData();
                                    });
                                } finally {
                                    dialog.loading = false;
                                }
                            },
                        }) as DialogReactive;
                    };
                }
            });
        }
    };

    const handleupdateRange = (v: string[]) => {
        if (rangeOptions) {
            if (rangeOptions[0]) {
                params.value[rangeOptions[0]] = v[0];
            }
            if (rangeOptions[1]) {
                params.value[rangeOptions[1]] = v[1];
            }
        }
    };

    const handleShowModal = (row: Partial<k> = {}) => {
        curItemdetail.value = row as any;
        showModel.value = true;
    };

    const handleSorterChange = async (sorter: any) => {
        if (sorter.order === false) {
            params.value.orderField = '';
            params.value.orderType = '';
        } else {
            params.value.orderType = sorter.order === 'ascend' ? 0 : 1;
            params.value.orderField = sorter.columnKey;
        }
        getData();
    };

    onActivated(() => {
        if (isInit) {
            initHandleEvent();
            getData();
        }
    });

    onActivated(() => {
        getData();
    });

    return {
        range,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        exportLoading,
        pagination,
        showModel,
        curItemdetail,
        handleMap,
        total,
        subtotal,
        handleSorterChange,
        rowKey,
        getData,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        handleExporttable,
    };
}
