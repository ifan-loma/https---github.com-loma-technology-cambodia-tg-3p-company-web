<script lang="ts" setup>
    interface Props {
        show: boolean;
        agentDetailData: Request_API.FindMerchanAgenttListRes;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const showModal = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });
</script>

<template>
    <n-drawer v-model:show="showModal" :width="600" placement="right">
        <n-drawer-content :title="$t('基本信息')" closable>
            <n-descriptions bordered :column="1" label-align="left" label-placement="left">
                <n-descriptions-item :label="$t('会员账号')">{{ agentDetailData.agentAccount || '-' }}</n-descriptions-item>
                <n-descriptions-item :label="$t('创建时间')">{{ agentDetailData.createdTime || '-' }}</n-descriptions-item>
                <n-descriptions-item :label="$t('代理级别')">
                    {{ agentDetailData.agentType === '3' ? $t('总代') : agentDetailData.agentType === '4' ? $t('区域代理') : $t('基础代理') }}
                </n-descriptions-item>
                <n-descriptions-item :label="$t('上级代理')">{{ agentDetailData.superiorAgentAccount || '-' }}</n-descriptions-item>
                <n-descriptions-item :label="$t('所属总代')">{{ agentDetailData.centralAccount || '-' }}</n-descriptions-item>
                <n-descriptions-item :label="$t('团队会员数')">{{ agentDetailData.teamMemberCount ?? '-' }}</n-descriptions-item>
                <n-descriptions-item :label="$t('全线佣金分成比')">{{ agentDetailData.commissionRatioDividedInto ?? '-' }}</n-descriptions-item>
                <n-descriptions-item :label="$t('账号状态')">
                    <n-tag type="success" round v-if="agentDetailData.status">
                        {{ $t('正常') }}
                    </n-tag>
                    <n-tag type="error" round v-else>
                        {{ $t('锁定') }}
                    </n-tag>
                </n-descriptions-item>
            </n-descriptions>
        </n-drawer-content>
    </n-drawer>
</template>

<style lang="scss" scoped></style>
