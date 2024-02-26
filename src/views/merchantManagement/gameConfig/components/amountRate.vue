<script lang="ts" setup>
    import { type DataTableColumns } from 'naive-ui';
    import { useCustomModal } from '@/hooks';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.MerchantConfiguration>;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    type RowData = {
        key: number;
        gameVenueNameCn?: string;
        rate?: number;
    };

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const { title, showModal } = useCustomModal(props, emit, {
        title: [t('代理游戏场馆费率查看')],
    });

    const columns: DataTableColumns<RowData> = [
        {
            title: t('接入游戏场馆'),
            key: 'gameVenueNameCn',
            width: 200,
            align: 'center',
        },
        {
            title: t('代理游戏费率') + '%',
            key: 'rate',
            width: 200,
            align: 'center',
            render: row => row.rate || '-',
        },
    ];
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-1000" :title="title" :hidenfooter="true">
        <CustomdataTable max-height="550" min-height="550" :columns="columns" :data="curItemdetail.gameVenueMerchantList || []" />
    </CustomModal>
</template>
