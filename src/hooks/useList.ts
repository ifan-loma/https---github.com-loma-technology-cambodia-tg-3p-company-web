import { type DialogReactive } from 'naive-ui';

import { cloneDeep } from 'lodash-es';

import { handleExport } from '@/utils';

interface pageType {
    page?: number;
    limit?: number;
    pageNum?: number;
    pageSize?: number;
}

interface handleOptions {
    event: string;
    asyncFunction: Function;
    text: string;
    successText: string;
}

type paramsType<T> = T & pageType;

export default function useList<T, k, U = any>({
    params,
    queryMethod,
    exportMethod,
    key,
    rangeOptions,
    handleOptions,
    isInit = true,
    totalKey,
}: {
    params: Ref<paramsType<T>>;
    isInit?: boolean;
    queryMethod: Function;
    exportMethod?: Function;
    key?: string;
    rangeOptions?: string[];
    handleOptions?: handleOptions[];
    totalKey?: string;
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

    const pagination = reactive({
        page: 1,
        pageSize: 20,
        showSizePicker: true,
        pageSizes: [20, 50, 100],
        itemCount: 0,
        onUpdatePage: (page: number) => {
            pagination.page = page;
            if (params.value.page) {
                params.value.page = page;
            } else {
                params.value.pageNum = page;
            }
            getData();
        },
        onUpdatePageSize: (pageSize: number) => {
            pagination.pageSize = pageSize;
            pagination.page = 1;
            if (params.value.page) {
                params.value.page = 1;
                params.value.limit = pageSize;
            } else {
                params.value.pageNum = 1;
                params.value.pageSize = pageSize;
            }
            getData();
        },
    });

    const rowKey = (row: any) => row[key || 'id'];
    const rowKeyCompleteData = (row: any) => row;

    const getData = async () => {
        tableLoading.value = true;
        try {
            const { datas } = await queryMethod({
                params: params.value,
            });
            if (datas && datas.pageResult) {
                dataList.value = datas.pageResult.data;
                pagination.itemCount = datas.pageResult.count;
                console.log(totalKey);
                if (totalKey) {
                    total.value = datas[totalKey];
                }
                return;
            }
            dataList.value = datas ? datas.data : [];
            pagination.itemCount = datas ? datas.count : 0;
        } finally {
            tableLoading.value = false;
        }
    };

    const handleQuery = async () => {
        searchLoading.value = true;
        pagination.page = 1;
        if (params.value.page) {
            params.value.page = 1;
        } else {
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
        exportLoading.value = true;
        try {
            handleExport(dataList.value, fileName);
        } finally {
            exportLoading.value = false;
        }
    };
    const Export = async () => {
        exportLoading.value = true;
        try {
            const _params = cloneDeep(params.value);
            delete _params.pageNum;
            delete _params.pageSize;
            if (exportMethod) {
                const { datas } = await exportMethod({ params: params.value });
                console.log('datas', datas);
                handleExport(datas, t('声明详情'));
            }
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
                            title: t('提示'),
                            content: t(item.text) + '?',
                            positiveText: t('确定'),
                            negativeText: t('取消'),
                            onPositiveClick: async () => {
                                dialog.loading = true;
                                try {
                                    await item.asyncFunction(params);
                                    window.$notification?.success({ title: t(item.successText), duration: 1000 });
                                    getData();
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
        console.log(v);
        if (!v) {
            range.value = null;
            params.value[rangeOptions![0]] = '';
            params.value[rangeOptions![1]] = '';
            console.log(range.value);
        } else {
            if (rangeOptions) {
                if (rangeOptions[0]) {
                    params.value[rangeOptions[0]] = v[0] + ' 00:00:00';
                }
                if (rangeOptions[1]) {
                    params.value[rangeOptions[1]] = v[1] + ' 23:59:59';
                }
            }
        }
    };
    const handleupdateRangeWithoutTime = (v: string[]) => {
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

    onMounted(() => {
        if (isInit) {
            initHandleEvent();
            getData();
        }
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
        rowKey,
        rowKeyCompleteData,
        getData,
        handleQuery,
        handleReset,
        handleShowModal,
        handleupdateRange,
        handleupdateRangeWithoutTime,
        handleExporttable,
        Export,
    };
}
