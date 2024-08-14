<script lang="tsx" setup>
    import { batchSaveOrUpdateGameVenueConfiguration, getMerchantListforGameVenues } from '@/api';
    import TheIcon from '@/components/custom/TheIcon.vue';
    import { useCustomModal, useLoading, useParams } from '@/hooks';
    import { NButton, NInputNumber, NSelect, NSpace, type DataTableColumns, type FormItemInst, type FormItemRule } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.MerchantConfiguration>;
        dataList: Request_API.MerchantConfiguration[];
        merchantList: Request_API.merchantNameAndCodeRes[];
        gameVenueList: Request_API.GameVenue[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'selectMerchant', val: string): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const PARAMS: Request_API.MerchantConfiguration = {
        merchantCode: undefined,
        gameVenueManagementId: undefined,
        gameVenueMerchantList: [],
    };

    const { t, locale } = useI18n();
    const { loading, setLoading } = useLoading();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('商户接入游戏场馆新增'), t('商户接入游戏场馆编辑')],
    });
    const { params, generateParams, initParams } = useParams<Request_API.MerchantConfiguration>(PARAMS, props);
    const submit = () => {};
    const formItem = ref<FormItemInst>();

    const gameVenueOptions = computed(() =>
        props.gameVenueList.filter(item => !params.value.gameVenueMerchantList.some(v => v.gameVenueId === item.id && !v.isEditing)),
    );

    const rule: FormItemRule = {
        trigger: ['blur', 'change'],
        validator() {
            if (!params.value.id) {
                return new Error(t('请选择商户'));
            }
        },
    };

    const columns: DataTableColumns<Request_API.GameVenueMerchant> = [
        {
            title: t('接入场馆'),
            key: 'id',
            align: 'center',
            render(row: any) {
                return row.isEditing ? (
                    <NSelect
                        v-model:value={row.gameVenueId}
                        status={row.gameVenueId ? undefined : 'error'}
                        options={gameVenueOptions.value as []}
                        labelField={locale.value === 'zh' ? 'gameVenueNameCn' : 'gameVenueNameEn'}
                        valueField="gameVenueId"></NSelect>
                ) : locale.value === 'zh' ? (
                    props.gameVenueList.filter(item => item.gameVenueId === row.gameVenueId)[0]?.gameVenueNameCn
                ) : (
                    props.gameVenueList.filter(item => item.gameVenueId === row.gameVenueId)[0]?.gameVenueNameEn
                );
            },
        },
        {
            title: t('代理游戏费率') + '%',
            key: 'rate',
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInputNumber v-model:value={row.rate} min={0} precision={2}></NInputNumber> : row.rate;
            },
        },
        {
            title: t('代理洗码比例') + '%',
            key: 'rate',
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInputNumber v-model:value={row.gameRebate} min={0} precision={2}></NInputNumber> : row.gameRebate;
            },
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(rowData, index) {
                return (
                    <NSpace justify="center">
                        {rowData.isEditing ? (
                            <NButton type="success" size="small" onClick={() => handleUpdate(rowData)}>
                                {{
                                    default: () => t('确定'),
                                    icon: () => <TheIcon icon="ant-design:save-outlined"></TheIcon>,
                                }}
                            </NButton>
                        ) : (
                            <NButton type="info" size="small" onClick={() => setEditing(rowData)}>
                                {{
                                    default: () => t('编辑'),
                                    icon: () => <TheIcon icon="ant-design:edit-outlined"></TheIcon>,
                                }}
                            </NButton>
                        )}
                        <NButton type="error" size="small" onClick={() => handleDelete(index)}>
                            {{
                                default: () => t('删除'),
                                icon: () => <TheIcon icon="ant-design:delete-outlined"></TheIcon>,
                            }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const handleCreate = () => {
        if (params.value.gameVenueMerchantList.filter(item => item.isEditing === true).length > 0) {
            window.$message?.error(t('请先保存正在编辑的接入游戏场馆'));
            return;
        }
        if (isEdit.value) {
            params.value.gameVenueMerchantList.push({
                id: undefined,
                rate: 8,
                gameRebate: 20,
                isEditing: true,
            });
        } else {
            formItem.value?.validate().then(() => {
                if (props.gameVenueList.length === params.value.gameVenueMerchantList.length) {
                    window.$message?.error(t('没有新的商户接入场馆'), { closable: false, duration: 1000 });
                } else {
                    params.value.gameVenueMerchantList.push({
                        id: undefined,
                        rate: 8,
                        gameRebate: 20,
                        isEditing: true,
                    });
                }
            });
        }
    };

    const handleSave = async () => {
        if (!params.value.id) {
            window.$message?.error(t('请选择商户'));
            return;
        }
        if (params.value.gameVenueMerchantList.length < 1) {
            window.$message?.error(t('请选择至少一个游戏场馆'));
            return;
        }
        if (params.value.gameVenueMerchantList.some(item => !item.gameVenueId)) {
            window.$message?.error(t('请选择游戏场馆'));
            return;
        }
        setModalLoading(true);
        try {
            await batchSaveOrUpdateGameVenueConfiguration({
                params: {
                    merchantId: params.value.id,
                    merchantCode: props.merchantList.filter(item => item.id === params.value.id)[0].merchantCode,
                    gameVenueConfigurationList: params.value.gameVenueMerchantList.map(item => ({
                        gameVenueId: item.gameVenueId,
                        rate: item.rate,
                        gameRebate: item.gameRebate,
                    })),
                },
            });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = (index: number) => {
        window.$dialog?.error({
            title: t('提示'),
            content: t('确定要删除数据吗') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: () => {
                params.value.gameVenueMerchantList.splice(index, 1);
            },
        });
    };

    const handleUpdate = (rowData: Request_API.GameVenueMerchant) => {
        if (!rowData.gameVenueId || !rowData.rate) {
            window.$message?.error(t('必须填接入场馆名称和代理游戏费率'));
        } else {
            rowData.isEditing = false;
        }
    };

    const setEditing = (rowData: Request_API.GameVenueMerchant) => {
        if (params.value.gameVenueMerchantList.filter(item => item.isEditing === true).length > 0) {
            window.$message?.error(t('请先保存正在编辑的接入游戏场馆'));
        } else {
            rowData.isEditing = true;
        }
    };

    const handleParams = () => {
        generateParams();
        const len = props.merchantList.filter(item => item.merchantCode === params.value.merchantCode).length;
        if (len) {
            params.value.id = props.merchantList.filter(item => item.merchantCode === params.value.merchantCode)[0].id;
            getDetail(params.value.merchantCode as string);
        }
    };

    const _getfindMerchantCompleteData = async (value: number, option: any) => {
        params.value.id = option.id;
        getDetail(option.merchantCode as string);
        params.value.gameVenueMerchantList = props.dataList.find((item: any) => item.merchantId === option.id)?.gameVenueMerchantList || [];
    };

    const getDetail = async (merchantCode: string) => {
        setLoading(true);
        try {
            const { datas } = await getMerchantListforGameVenues({
                params: {
                    pageNum: 1,
                    pageSize: 10000,
                    merchantCode,
                },
            });
            params.value.gameVenueMerchantList = datas.data.map(item => ({
                ...item,
                isEditing: false,
            }));
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () => {
        params.value.gameVenueMerchantList = [];
    };

    const handleInit = () => (props.curItemdetail.merchantCode ? handleParams() : initParams());
</script>
<template>
    <CustomModal
        v-model:show="showModal"
        class="w-80%"
        :title="title"
        :handleInit="handleInit"
        @submit="submit"
        :hidenfooter="true"
        @after-leave="closeModal">
        <n-space class="mb-10">
            <template v-if="!isEdit">
                <n-form-item ref="formItem" :show-feedback="false" :label="$t('选择商户')" label-placement="left" :rule="rule">
                    <n-select
                        filterable
                        class="w-180"
                        v-model:value="params.id"
                        label-field="merchantName"
                        value-field="id"
                        :options="(merchantList as [])"
                        :on-update:value="_getfindMerchantCompleteData" />
                </n-form-item>
            </template>
            <n-button type="info" @click="handleCreate">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('新增') }}
            </n-button>
            <n-button @click="handleSave" type="success" :loading="modalLoading">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('保存') }}
            </n-button>
        </n-space>
        <CustomdataTable class="h-75vh" :columns="columns" :loading="loading" :data="params.gameVenueMerchantList" />
    </CustomModal>
</template>
