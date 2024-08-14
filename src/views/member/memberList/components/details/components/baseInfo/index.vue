<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-08-07 17:17:15
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\member\memberList\components\details\components\baseInfo\index.vue
-->
<script lang="ts" setup>
    import { queryBasicInformation } from '@/api';
    const { t } = useI18n();
    const resData = ref<Request_API.baseInfoTypeRes>({} as any);

    const props = defineProps<{
        curItemdetail: any;
    }>();

    const STATUS = {
        true: t('正常'),
        false: t('禁用'),
    };
    const STATUSTYPE = {
        true: 'success',
        false: 'error',
    };

    const loading = ref(false);
    const getData = async () => {
        loading.value = true;
        try {
            const { datas } = await queryBasicInformation({
                params: {
                    memberId: props.curItemdetail.memberId,
                },
            });
            resData.value = datas;
        } finally {
            loading.value = false;
        }
    };

    onMounted(() => {
        getData();
    });
</script>

<template>
    <div>
        <div v-if="loading" class="text-center mt-60">
            <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
        </div>
        <n-grid x-gap="12" y-gap="30" :cols="4" v-else>
            <n-gi>
                <span class="mr-8">{{ $t('注册时间') }}:</span>
                <span>{{ resData.registerTime ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('注册时间') }}:</span>
                <span>{{ resData.registerTime ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('会员账号') }}:</span>
                <span>{{ resData.memberAccount ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('注册IP') }}:</span>
                <span>{{ resData.registeredIP ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('手机号') }}:</span>
                <span>{{ resData.phoneCode ?? '-' }}{{ resData.phoneNumber ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('邮箱') }}:</span>
                <span>{{ resData.email ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('注册域名') }}:</span>
                <span>{{ resData.registeredDomain ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('代理归属') }}:</span>
                <span>{{ resData.agentAttribution ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('VIP等级') }}:</span>
                <span>{{ resData.vipLevel ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('状态') }}:</span>
                <n-tag :type="STATUSTYPE[resData.status]">
                    {{ STATUS[resData.status] ?? '-' }}
                </n-tag>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('晋级进度') }}:</span>
                <span>{{ resData.promotionProgress ?? '-' }}</span>
            </n-gi>
            <n-gi>
                <span class="mr-8">{{ $t('保级进度') }}:</span>
                <span>{{ resData.relegationProgress ?? '-' }}</span>
            </n-gi>
        </n-grid>
    </div>
</template>
