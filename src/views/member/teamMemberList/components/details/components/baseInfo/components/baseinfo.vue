<script lang="ts" setup>
    import { queryBasicInformation } from '@/api';
    const { t } = useI18n();
    const resData = ref<any>({} as any);

    const props = defineProps<{
        curItemdetail: any;
    }>();

    const STATUS = {
        true: t('normal'),
        false: t('disable'),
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
    <div v-if="loading" class="text-center mt-60">
        <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
    </div>
    <n-grid x-gap="12" y-gap="20" cols="1 400:2 600:3 800:4" v-else>
        <n-gi>
            <span class="mr-8">{{ $t('member_id') }}:</span>
            <span>{{ resData.memberId ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('agent_id') }}:</span>
            <span>{{ resData.agentId ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('member_account') }}:</span>
            <span>{{ resData.memberAccount ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('vip_level') }}:</span>
            <span>{{ resData.vipLevel ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('status') }}:</span>
            <n-tag :type="STATUSTYPE[resData.status]">
                {{ STATUS[resData.status] ?? '-' }}
            </n-tag>
        </n-gi>

        <n-gi>
            <span class="mr-8">{{ $t('phone_number') }}:</span>
            <span>{{ resData.phoneCode ?? '-' }}{{ resData.phoneNumber ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('email') }}:</span>
            <span>{{ resData.email ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('registration_domain') }}:</span>
            <span>{{ resData.registeredDomain ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('agent_affiliation') }}:</span>
            <span>{{ resData.agentAttribution ?? '-' }}</span>
        </n-gi>

        <n-gi>
            <span class="mr-8">{{ $t('upgrade_progress') }}:</span>
            <span>{{ resData.promotionProgress ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('retention_progress') }}:</span>
            <span>{{ resData.relegationProgress ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('turnover_multiplier_') }}:</span>
            <span>{{ resData.codingRatio ?? '-' }}</span>
        </n-gi>
        <!-- <n-gi>
            <span class="mr-8">{{ $t('deposit_Limit') }}:</span>
            <span>{{ resData.depositLimit ?? '-' }}</span>
        </n-gi> -->
        <n-gi>
            <span class="mr-8">{{ $t('VIP_real_time_grade_flow_amount') }}:</span>
            <span>{{ resData.vipIntegral ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('registration_ip') }}:</span>
            <span>{{ resData.registeredIP ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('registration_time') }}:</span>
            <span>{{ resData.registerTime ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('last_login') }}:</span>
            <span>{{ resData.lastLoginIp ?? '-' }}</span>
        </n-gi>
        <n-gi>
            <span class="mr-8">{{ $t('last_login_time_') }}:</span>
            <span>{{ resData.lastLoginTime ?? '-' }}</span>
        </n-gi>
    </n-grid>
</template>
