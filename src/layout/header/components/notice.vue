<script setup lang="tsx">
    import { getToken, useSocket } from '@/utils';
    import { NIcon } from 'naive-ui';

    const { t } = useI18n();
    const router = useRouter();

    const audioPlayer = ref<HTMLAudioElement | null>(null);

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
    };

    const openWebSocket = async (access_token: string) => {
        const { socket, on } = useSocket((window as any).WS_URL + '?access_token=' + access_token);
        on('colse', () => console.log('Socket closed'));

        on('open', (event: any) => {
            console.log('websocket连接伤服务器', event);
        });

        socket.on('message', (data: any) => {
            if (data && data !== 'PONG') {
                //orderType:  1-充值订单 2-提现订单 3-异常订单
                if (JSON.parse(data)?.data.orderType.toString() === '1') {
                    if (
                        !options.value[0].status &&
                        !options.value[2].status &&
                        !options.value[3].status &&
                        options.value[0].value < JSON.parse(data)?.data.pendingOrderCnt
                    ) {
                        window.$notification?.success({ title: t('You_have_a_new_recharge_review_order'), duration: 1000 });
                        audioPlayer.value.play();
                    }
                    options.value[0].value = JSON.parse(data)?.data.pendingOrderCnt;
                    options.value[0].status = false;
                }

                //提现
                if (JSON.parse(data)?.data.orderType.toString() === '2') {
                    if (
                        !options.value[0].status &&
                        !options.value[2].status &&
                        !options.value[3].status &&
                        options.value[1].value < JSON.parse(data)?.data.pendingOrderCnt
                    ) {
                        window.$notification?.success({ title: t('You_have_a_new_withdrawal_order_to_be_reviewed'), duration: 1000 });
                        audioPlayer.value.play();
                    }
                    options.value[1].value = JSON.parse(data)?.data.pendingOrderCnt;
                    options.value[1].status = false;
                }
                //异常
                if (JSON.parse(data)?.data.orderType.toString() === '3') {
                    if (
                        !options.value[0].status &&
                        !options.value[2].status &&
                        !options.value[3].status &&
                        options.value[3].value < JSON.parse(data)?.data.pendingOrderCnt
                    ) {
                        window.$notification?.success({ title: t('You_have_a_new_abnormal_order_to_be_reviewed'), duration: 1000 });
                        audioPlayer.value.play();
                    }
                    options.value[2].value = JSON.parse(data)?.data.pendingOrderCnt;
                    options.value[2].status = false;
                }
            }
        });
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

    onMounted(() => {
        openWebSocket(getToken());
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
