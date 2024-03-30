<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-03-29 17:58:08
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\memberManagement\memberListDetails\components\baseInfo\index.vue
-->
<script lang="ts" setup>
    import { queryBaseInfo } from '@/api';
    import { useRoute } from 'vue-router';

    const route = useRoute();

    const baseInfoData = ref<Request_API.baseInfoTypeRes>({} as any);

    const getData = async () => {
        const { datas } = await queryBaseInfo({
            params: {
                memberAccount: route.params.id,
            },
        });
        baseInfoData.value = datas;
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <n-descriptions label-placement="left" :title="$t('基本信息')" bordered :column="3">
        <n-descriptions-item :label="$t('注册时间')">{{ baseInfoData.registerTime ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('会员账号')">{{ baseInfoData.memberAccount ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('注册IP')">{{ baseInfoData.registeredIP ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('手机号')">{{ baseInfoData.phoneCode ?? '--' }}{{ baseInfoData.phoneNumber ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('邮箱')">{{ baseInfoData.email ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('注册域名')">{{ baseInfoData.registeredDomain ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('代理归属')">{{ baseInfoData.grassrootsAgent ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('VIP等级')">{{ baseInfoData.vipLevel ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('状态')">{{ baseInfoData.status ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('晋级进度')">{{ baseInfoData.validBetInfoProgress ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('保级进度')">{{ baseInfoData.relegationEffectiveTurnover ?? '--' }}</n-descriptions-item>
    </n-descriptions>
</template>

<style lang="scss" scoped></style>
