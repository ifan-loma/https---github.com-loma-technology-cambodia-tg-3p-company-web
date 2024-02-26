<script lang="tsx" setup>
    import { type DataTableColumns, type FormItemRule, type FormItemInst, NButton, NSpace, NInputNumber, NSelect } from 'naive-ui';
    import TheIcon from '@/components/custom/TheIcon.vue';
    import { useCustomModal, useParams } from '@/hooks';
    import { batchSaveOrUpdateGameVenueConfiguration } from '@/api';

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
        id: undefined,
        merchantCode: undefined,
        gameVenueManagementId: undefined,
        gameVenueMerchantList: [],
    };

    const { t, locale } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('商户接入场馆新增'), t('商户接入游戏场馆编辑')],
    });

    const { params, generateParams, initParams } = useParams<Request_API.MerchantConfiguration>(PARAMS, props);

    const submit = () => {};

    const formItem = ref<FormItemInst>();

    const gameVenueOptions = computed(() =>
        props.gameVenueList.filter(item => !params.value.gameVenueMerchantList.some(v => v.id === item.id && !v.isEditing)),
    );

    const rule: FormItemRule = {
        trigger: ['blur', 'change'],
        validator() {
            if (!params.value.merchantCode) {
                return new Error(t('请选择商户'));
            }
        },
    };

    const columns: DataTableColumns<Request_API.GameVenueMerchant> = [
        {
            title: t('接入场馆'),
            key: 'id',
            width: 200,
            align: 'center',
            render(row: any) {
                return row.isEditing ? (
                    <NSelect
                        v-model:value={row.id}
                        status={row.id ? undefined : 'error'}
                        options={gameVenueOptions.value as []}
                        labelField={locale.value === 'zh' ? 'gameVenueNameCn' : 'gameVenueNameEn'}
                        valueField="id"></NSelect>
                ) : locale.value === 'zh' ? (
                    props.gameVenueList.filter(item => item.id === row.id)[0].gameVenueNameCn
                ) : (
                    props.gameVenueList.filter(item => item.id === row.id)[0].gameVenueNameEn
                );
            },
        },
        {
            title: t('代理游戏费率%'),
            key: 'rate',
            width: 200,
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInputNumber v-model:value={row.rate} min={0} precision={2}></NInputNumber> : row.rate;
            },
        },
        {
            title: t('操作'),
            key: 'index',
            align: 'center',
            width: 100,
            fixed: 'right',
            render(rowData) {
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
                        <NButton type="error" size="small" onClick={() => handleDelete(rowData.id as number)}>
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
                gameVenueNameCn: '',
                rate: 8,
                isEditing: true,
            });
        } else {
            formItem.value?.validate().then(() => {
                if (props.gameVenueList.length === params.value.gameVenueMerchantList.length) {
                    window.$message?.error(t('没有新的商户接入场馆'), { closable: false, duration: 1000 });
                } else {
                    params.value.gameVenueMerchantList.push({
                        id: undefined,
                        gameVenueNameCn: '',
                        rate: 8,
                        isEditing: true,
                    });
                }
            });
        }
    };

    const handleSave = async () => {
        if (!params.value.merchantCode) {
            window.$message?.error(t('请选择商户'));
            return;
        }
        if (params.value.gameVenueMerchantList.length < 1) {
            window.$message?.error(t('请选择至少一个游戏场馆'));
            return;
        }
        if (params.value.gameVenueMerchantList.some(item => !item.id)) {
            window.$message?.error(t('请选择游戏场馆'));
            return;
        }
        setModalLoading(true);
        try {
            await batchSaveOrUpdateGameVenueConfiguration({
                params: {
                    merchantId: props.merchantList.filter(item => item.merchantCode === params.value.merchantCode)[0].id,
                    merchantCode: params.value.merchantCode,
                    gameVenueConfigurationList: params.value.gameVenueMerchantList.map(item => ({
                        gameVenueId: item.id,
                        rate: item.rate,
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

    const handleDelete = (id?: number) => {
        window.$dialog?.error({
            title: t('提示'),
            content: t('确定要删除数据吗') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: () => {
                params.value.gameVenueMerchantList = params.value.gameVenueMerchantList.filter(item => item.id !== id);
            },
        });
    };

    const handleUpdate = (rowData: Request_API.GameVenueMerchant) => {
        if (!rowData.id || !rowData.rate) {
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

    const selectMerchant = (value: string) => {
        params.value.merchantCode = value;
        const item = props.dataList.filter(item => item.merchantCode === value)[0];
        params.value.gameVenueMerchantList = item.gameVenueMerchantList.map(item => ({
            ...item,
            isEditing: false,
        }));
    };

    const handleParams = () => {
        generateParams();
        if (props.curItemdetail.gameVenueMerchantList) {
            params.value.gameVenueMerchantList = props.curItemdetail.gameVenueMerchantList.map(item => ({
                ...item,
                isEditing: false,
            }));
        }
    };

    const handleInit = () => (props.curItemdetail.id ? handleParams() : initParams());
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-1000" :title="title" :handleInit="handleInit" @submit="submit" :hidenfooter="true">
        <n-space class="mb-10">
            <template v-if="!isEdit">
                <n-form-item ref="formItem" :label="$t('选择商户')" label-placement="left" :rule="rule">
                    <n-select
                        class="w-180"
                        v-model:value="params.merchantCode"
                        label-field="merchantName"
                        value-field="merchantCode"
                        :options="(merchantList as [])"
                        :on-update:value="selectMerchant" />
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
        <CustomdataTable max-height="550" min-height="550" :columns="columns" :data="params.gameVenueMerchantList" />
    </CustomModal>
</template>
