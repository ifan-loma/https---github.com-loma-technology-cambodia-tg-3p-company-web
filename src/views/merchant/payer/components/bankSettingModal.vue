<script lang="tsx" setup>
    import { CustomInput, IconButton, TheIcon } from '@/components/custom/index';
    import { useCustomModal, useLoading } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { NSpace, type DataTableColumns } from 'naive-ui';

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
            const isValid = dataList.value.every(item => item.fromCode.trim() !== '' && item.fromName.trim() !== '');
            if (!isValid) {
                window.$message?.error(t('请填写银行代码和银行名称'));
                return;
            }
            const isValid2 = dataList.value.every(item => item.fromCode !== item.fromName);
            if (!isValid2) {
                window.$message?.error(t('银行代码和银行名称不可以相同'));
                return;
            }
            const bankNameArr = dataList.value.map(item => item.fromName);
            const isValid3 = bankNameArr.filter((item, index) => bankNameArr.indexOf(item) !== index);
            if (isValid3.length) {
                window.$message?.error(t('银行名称不可以重复'));
                return;
            }
            emit('setBankConfigData', dataList.value);
            showModal.value = false;
        } finally {
            setLoading(false);
        }
    };

    const columns: DataTableColumns<Request_API.bankConfig> = [
        {
            title: t('银行名称'),
            key: 'name',
            align: 'center',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <CustomInput v-model:value={row.fromName} status={!row.fromName ? 'error' : 'success'} />
                    </NSpace>
                );
            },
        },
        {
            title: t('银行代码'),
            key: 'code',
            align: 'center',
            render(row: any) {
                return (
                    <NSpace justify="center">
                        <CustomInput v-model:value={row.fromCode} status={!row.fromCode ? 'error' : 'success'} />
                    </NSpace>
                );
            },
        },
        {
            title: t('操作'),
            key: 'operate',
            width: 100,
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
        dataList.value.unshift({
            fromName: '',
            fromCode: '',
        });
    };

    const handleDelete = (index: number) => {
        window.$dialog?.error({
            title: t('提示'),
            content: t('确定要删除数据吗') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: () => {
                if (index !== -1) {
                    dataList.value.splice(index, 1);
                    window.$notification?.success({ title: t('操作成功'), duration: 1000 });
                }
            },
        });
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
    <CustomModal v-model:show="showModal" class="w-800" :title="$t('银行设定')" :handleInit="handleInit" :loading="modalLoading">
        <n-button type="info" @click="handleClick()" class="mb-10 float-right">
            <template #icon>
                <TheIcon icon="ant-design:plus-circle-outlined" />
            </template>
            {{ $t('新增') }}
        </n-button>
        <n-form :model="dataList">
            <CustomdataTable :columns="columns" :data="dataList" :flex-height="undefined" :max-height="500" :min-height="500" />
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
                    {{ $t('取消') }}
                </n-button>
            </n-space>
        </template>
    </CustomModal>
</template>
