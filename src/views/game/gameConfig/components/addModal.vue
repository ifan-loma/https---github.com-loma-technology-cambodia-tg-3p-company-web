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

    const { t } = useI18n();
    const { loading, setLoading } = useLoading();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('merchant_access'), t('merchant_access_game')],
    });
    const { params, generateParams, initParams } = useParams<Request_API.MerchantConfiguration>(PARAMS, props);
    const submit = () => {};
    const formItem = ref<FormItemInst>();

    const gameVenueOptions = computed(() =>
        props.gameVenueList.filter(
            item => !params.value.gameVenueMerchantList.some((v: any) => v.gameVenueCode === item.gameVenueCode && !v.isEditing),
        ),
    );

    console.log(gameVenueOptions);

    const rule: FormItemRule = {
        trigger: ['blur', 'change'],
        validator() {
            if (!params.value.id) {
                return new Error(t('please_select_merchant'));
            }
        },
    };

    const columns: DataTableColumns = [
        {
            title: t('access_venue'),
            key: 'id',
            align: 'center',
            render(row: any) {
                return props.gameVenueList.filter((item: any) => item.gameVenueCode === row.gameVenueCode)[0].gameVenueCode;
            },
        },
        {
            title: t('agent_game') + '%',
            key: 'rate',
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInputNumber v-model:value={row.rate} min={0} precision={2}></NInputNumber> : row.rate;
            },
        },
        {
            title: t('agent_wash') + '%',
            key: 'rate',
            align: 'center',
            render(row: any) {
                return row.isEditing ? <NInputNumber v-model:value={row.gameRebate} min={0} precision={2}></NInputNumber> : row.gameRebate;
            },
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            render(rowData, index) {
                return (
                    <NSpace justify="center">
                        {rowData.isEditing ? (
                            <NButton type="success" size="small" onClick={() => handleUpdate(rowData)}>
                                {{
                                    default: () => t('confirm_'),
                                    icon: () => <TheIcon icon="ant-design:save-outlined"></TheIcon>,
                                }}
                            </NButton>
                        ) : (
                            <NButton type="info" size="small" onClick={() => setEditing(rowData)}>
                                {{
                                    default: () => t('edit'),
                                    icon: () => <TheIcon icon="ant-design:edit-outlined"></TheIcon>,
                                }}
                            </NButton>
                        )}
                    </NSpace>
                );
            },
        },
    ];

    const handleSave = async () => {
        if (!params.value.id) {
            window.$message?.error(t('please_select_merchant'));
            return;
        }
        if (params.value.gameVenueMerchantList.length < 1) {
            window.$message?.error(t('please_select_at_least_one_game'));
            return;
        }
        if (params.value.gameVenueMerchantList.some(item => !item.gameVenueCode)) {
            window.$message?.error(t('please_select_game'));
            return;
        }
        setModalLoading(true);
        try {
            await batchSaveOrUpdateGameVenueConfiguration({
                params: {
                    merchantId: params.value.id,
                    merchantCode: props.merchantList.filter(item => item.id === params.value.id)[0].merchantCode,
                    gameVenueConfigurationList: params.value.gameVenueMerchantList.map(item => ({
                        gameVenueCode: item.gameVenueCode,
                        rate: item.rate,
                        gameRebate: item.gameRebate,
                    })),
                },
            });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            emit('getData');
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const handleUpdate = (rowData: Request_API.GameVenueMerchant) => {
        if (!rowData.gameVenueCode || !rowData.rate) {
            window.$message?.error(t('you_must'));
        } else {
            rowData.isEditing = false;
        }
    };

    const setEditing = (rowData: Request_API.GameVenueMerchant) => {
        if (params.value.gameVenueMerchantList.filter(item => item.isEditing === true).length > 0) {
            window.$message?.error(t('please_save'));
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
        class="w-1200"
        :title="title"
        :handleInit="handleInit"
        @submit="submit"
        :hidenfooter="true"
        @after-leave="closeModal">
        <n-space class="mb-10">
            <template v-if="!isEdit">
                <n-form-item ref="formItem" :show-feedback="false" :label="$t('select_merchant')" label-placement="left" :rule="rule">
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
            <n-button @click="handleSave" type="success" :loading="modalLoading">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('save') }}
            </n-button>
        </n-space>
        <CustomdataTable class="h-75vh" :columns="columns" :loading="loading" :data="params.gameVenueMerchantList" />
    </CustomModal>
</template>
