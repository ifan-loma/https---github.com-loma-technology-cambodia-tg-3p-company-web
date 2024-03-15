<script lang="ts" setup>
    import { DataTableColumns } from 'naive-ui';
    import { useCustomModal, useLoading } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.addressBookRes[]> | [];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const { loading } = useLoading();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const { t } = useI18n();

    const { modalLoading, showModal } = useCustomModal(props, emit, {});
    const columns: DataTableColumns<Request_API.addressBookRes> = [
        {
            title: t('姓名'),
            key: 'contactName',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('手机号'),
            key: 'mobileNumber',
            align: 'center',
            width: 150,
        },
    ];
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="$t('通讯录')" :loading="modalLoading" :hidenfooter="true">
        <CustomdataTable :single-line="false" :columns="columns" :data="props.curItemdetail" :flex-height="undefined" :loading="loading" />
    </CustomModal>
</template>
