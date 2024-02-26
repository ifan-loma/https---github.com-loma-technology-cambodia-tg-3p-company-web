<script lang="tsx" setup>
    import { type DataTableColumns, NSpace, NInput } from 'naive-ui';
    import { TheIcon, IconButton } from '@/components/custom/index';
    import { useCustomModal, useLoading } from '@/hooks';
    import { cloneDeep } from 'lodash-es';

    interface Props {
        show: boolean;
        bankDetails: Request_API.bankConfig[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'setBankConfigData', val: any): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const dataList = ref<Request_API.bankConfig[]>([]);

    const { loading, setLoading } = useLoading();
    const { modalLoading, showModal } = useCustomModal(props, emit, {
        id: 'id',
    });

    const submit = () => {
        setLoading(true);
        try {
            const isValid = dataList.value.every(item => item.bankCode.trim() !== '' && item.bankCode.trim() !== '');
            if (isValid) {
                emit('setBankConfigData', dataList.value);
                showModal.value = false;
            } else {
                console.log('Please fill in all fields');
            }
        } finally {
            setLoading(false);
        }
    };

    const columns: DataTableColumns<Request_API.bankConfig> = [
        {
            title: t('银行名称'),
            key: 'name',
            align: 'center',
            render(row: any, index: number) {
                return (
                    <NSpace justify="center">
                        <NInput
                            value={row.bankName}
                            onInput={value => (row.bankName = value)}
                            minlength={1}
                            status={!dataList.value[index].bankName || dataList.value[index].bankName.trim() === '' ? 'error' : 'success'}
                        />{' '}
                    </NSpace>
                );
            },
        },
        {
            title: t('银行代码'),
            key: 'code',
            align: 'center',
            render(row: any, index: number) {
                return (
                    <NSpace justify="center">
                        <NInput
                            value={row.bankCode}
                            onInput={value => (row.bankCode = value)}
                            minlength={1}
                            status={!dataList.value[index].bankCode || dataList.value[index].bankCode.trim() === '' ? 'error' : 'success'}
                        />{' '}
                    </NSpace>
                );
            },
        },
        {
            title: t('银行代码'),
            key: 'code',
            width: 50,
            align: 'center',
            render(row, index) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            style={{ align: 'center' }}
                            text={t('删除')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            onClick={() => handleDelete(index)}
                        />
                    </NSpace>
                );
            },
        },
    ];
    const handleClick = () => {
        dataList.value.push({
            bankName: '',
            bankCode: '',
        });
    };
    const handleDelete = (index: number) => {
        if (index !== -1) {
            dataList.value.splice(index, 1);
        }
    };
    const handleParams = () => {
        dataList.value = cloneDeep(props.bankDetails);
    };
    const handleInitParams = () => {
        dataList.value = [];
    };

    const handleInit = () => {
        props.bankDetails.length ? handleParams() : handleInitParams();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-800" :title="$t('Bank Details')" :handleInit="handleInit" :loading="modalLoading">
        <n-button type="info" @click="handleClick()" class="mb-10 float-right">
            <template #icon>
                <TheIcon icon="ant-design:plus-circle-outlined" />
            </template>
            {{ $t('新增') }}
        </n-button>
        <n-form :model="dataList">
            <CustomdataTable :columns="columns" :data="dataList" :flex-height="undefined" :max-height="500" />
        </n-form>
        <template #footer>
            <n-space justify="center">
                <n-button type="success" @click="submit" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" />
                    </template>
                    {{ $t('确认') }}
                </n-button>
                <n-button type="warning" @click="showModal = false">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" />
                    </template>
                    {{ $t('Cancel') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
