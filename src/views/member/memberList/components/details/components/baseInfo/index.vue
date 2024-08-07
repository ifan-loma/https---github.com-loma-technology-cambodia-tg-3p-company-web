<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 17:17:15
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\memberList\components\details\components\baseInfo\index.vue
-->
<script lang="ts" setup>
    import { queryBaseInfo } from '@/api';
    import { useRoute } from 'vue-router';

    const route = useRoute();
    const { t } = useI18n();
    const resData = ref<Request_API.baseInfoTypeRes>({} as any);

    const STATUS = {
        true: t('正常'),
        false: t('锁定'),
    };
    const STATUSTYPE = {
        true: 'success',
        false: 'error',
    };
    const getData = async () => {
        const { datas } = await queryBaseInfo({
            params: {
                memberId: route.params.id,
            },
        });
        resData.value = datas;
    };

    // onMounted(() => {
    //     getData();
    // });
</script>

<template>
    <div v-if="Object.keys(resData).length === 0" class="text-center mt-60">
        <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
    </div>
    <n-descriptions v-else label-placement="left" :title="$t('基本信息')" bordered :column="3">
        <n-descriptions-item :label="$t('注册时间')">{{ resData.registerTime ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('会员账号')">{{ resData.memberAccount ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('注册IP')">{{ resData.registeredIP ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('手机号')">{{ resData.phoneCode ?? '-' }}-{{ resData.phoneNumber ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('邮箱')">{{ resData.email ?? '--' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('注册域名')">{{ resData.registeredDomain ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('代理归属')">{{ resData.agentAttribution ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('VIP等级')">{{ resData.vipLevel ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('状态')">
            <n-tag :type="STATUSTYPE[resData.status]" round>
                {{ STATUS[resData.status] ?? '-' }}
            </n-tag>
        </n-descriptions-item>
        <n-descriptions-item :label="$t('晋级进度')">{{ resData.promotionProgress ?? '-' }}</n-descriptions-item>
        <n-descriptions-item :label="$t('保级进度')">{{ resData.relegationProgress ?? '-' }}</n-descriptions-item>
    </n-descriptions>
</template>

<style lang="scss" scoped></style>
