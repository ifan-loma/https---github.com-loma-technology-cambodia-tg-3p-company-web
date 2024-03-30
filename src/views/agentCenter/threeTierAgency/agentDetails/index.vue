<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-07 17:47:33
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\threeTierAgency\agentDetails\index.vue
-->
<script lang="ts" setup>
    import { getAgentRelationships } from '@/api';

    const route = useRoute();
    const data = ref<Request_API.FindMerchanAgenttListRes>();

    onMounted(async () => {
        const { datas } = await getAgentRelationships({
            params: { agentAccount: route.query.agentAccount },
        });
        data.value = datas;
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-descriptions title="基本信息" bordered :column="4" label-align="left" label-placement="left">
            <n-descriptions-item :label="$t('会员账号')">{{ (data && data?.agentAccount) || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('创建时间')">{{ (data && data?.createdTime) || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('代理级别')">{{ (data && data?.centralAgentId) || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('上级代理')">{{ (data && data?.superiorAgentAccount) || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('所属总代')">{{ (data && data?.agentAccount) || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('团队玩家')">{{ (data && data?.teamMemberCount) || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('全线��金分成比')">{{ data?.commissionRatioDividedInto || '-' }}</n-descriptions-item>
            <n-descriptions-item :label="$t('账号状态')">{{ data && data?.status ? $t('普通的') : $t('禁用') }}</n-descriptions-item>
        </n-descriptions>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
