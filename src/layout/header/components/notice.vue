<script setup lang="tsx">
    import { useUserStore } from '@/store';
    import { TheIcon } from '~/src/components/custom';

    const { t } = useI18n();
    const router = useRouter();
    const userStore = useUserStore();
    const audioPlayer = ref<HTMLAudioElement | null>(null);

    const audioStatus = ref(false);

    const options = ref<any[]>([
        {
            key: 'recharge',
            label: t('recharge_order'),
            value: 0,
            status: true,
            icon: 'marketeq:download-5',
        },
        {
            key: 'withdraw',
            label: t('Withdrawal_Order'),
            value: 0,
            status: true,
            icon: 'marketeq:upload-5',
        },
        {
            key: 'abnormal',
            label: t('Abnormal_orders'),
            value: 0,
            status: true,
            icon: 'marketeq:receipt-clese',
        },
        {
            key: 'financialwithdrawal',
            label: t('Financial_withdrawal'),
            value: 0,
            status: true,
            icon: 'marketeq:receipt-clese',
        },
    ]);

    const handleSelect = (key: string | number) => {
        if (key === 'recharge') {
            router.push('/order/rechargeRecord');
        }

        if (key === 'withdraw') {
            router.push('/order/withdrawalRecord');
        }
        if (key === 'abnormal') {
            router.push('/order/abnormalorders');
        }
        if (key === 'financialwithdrawal') {
            router.push('/order/financialWithdrawal');
        }
    };

    const total = computed(() => options.value[0].value + options.value[1].value + options.value[2].value);

    const renderLabel = (options: any) => {
        return (
            <div class="flex justify-between min-w-120">
                <span>{{ default: () => options.label }}</span>
                <span class=" text-red-500">{{ default: () => options.value }}</span>
            </div>
        );
    };

    const renderIcon = (options: any) => {
        return <TheIcon class="cursor-pointer dark:text-light-50" icon={options.icon} />;
    };

    watch(
        () => userStore.getWsData,
        (res: any) => {
            //orderType:  1-充值订单 2-提现订单 3-异常订单  4-财务出款
            if (res.data.orderType.toString() === '1') {
                if (audioStatus.value && options.value[0].value < res.data.pendingOrderCnt) {
                    window.$notification?.success({ title: t('You_have_a_new_recharge_review_order'), duration: 3000 });
                    audioPlayer.value?.play();
                }
                options.value[0].value = res.data.pendingOrderCnt;
            }
            //提现
            if (res.data.orderType.toString() === '2') {
                if (audioStatus.value && options.value[1].value < res.data.pendingOrderCnt) {
                    window.$notification?.success({ title: t('You_have_a_new_withdrawal_order_to_be_reviewed'), duration: 3000 });
                    audioPlayer.value?.play();
                }
                options.value[1].value = res.data.pendingOrderCnt;
            }
            //异常
            if (res.data.orderType.toString() === '3') {
                if (audioStatus.value && options.value[2].value < res.data.pendingOrderCnt) {
                    window.$notification?.success({ title: t('You_have_a_new_abnormal_order_to_be_reviewed'), duration: 3000 });
                    audioPlayer.value?.play();
                }
                options.value[2].value = res.data.pendingOrderCnt;
            }

            //财务出款
            if (res.data.orderType.toString() === '4') {
                if (audioStatus.value && options.value[3].value < res.data.pendingOrderCnt) {
                    window.$notification?.success({ title: t('You_have_a_new_financial_withdrawal_order'), duration: 3000 });
                    audioPlayer.value?.play();
                }
                options.value[3].value = res.data.pendingOrderCnt;
            }
        },
    );

    onMounted(() => {
        userStore.openWebSocket();
        setTimeout(() => {
            audioStatus.value = true;
        }, 5000);
    });
</script>

<template>
    <n-dropdown trigger="hover" :options="options" @select="handleSelect" :render-label="renderLabel" :render-icon="renderIcon" size="large">
        <n-badge :value="total" class="mr-20" :max="99">
            <TheIcon class="cursor-pointer dark:text-light-50" icon="fa6-regular:bell" :size="24" />
        </n-badge>
    </n-dropdown>
    <audio ref="audioPlayer">
        <source src="@/assets/mp/orders.mp3" type="audio/mpeg" />
    </audio>
</template>
