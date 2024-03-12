<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { postgeneralControlWalletSaveOrUpdate } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.generalControlWalletResult>;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.saveGeneralControlWalletParams = {
        id: null,
        walletNameCn: '',
        walletNameEn: '',
        walletStatus: 1,
        walletSort: null,
        walletImgPc: '',
        walletImgApp: '',
        controlStatus: 1,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {});
    const columns: DataTableColumns<Request_API.merchantListRes> = [
        {
            title: t('姓名'),
            key: 'name',
            align: 'center',
            width: 200,
            fixed: 'left',
        },
        {
            title: t('手机号'),
            key: 'number',
            align: 'center',
            width: 150,
        },
    ];
    const dataList = [
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
        {
            name: 'Taylor',
            number: '3453535464',
        },
    ];
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="$t('通讯录')" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomdataTable :pagination="pagination" :single-line="false" :loading="tableLoading" :columns="columns" :data="dataList" :remote="true" />
    </CustomModal>
</template>
