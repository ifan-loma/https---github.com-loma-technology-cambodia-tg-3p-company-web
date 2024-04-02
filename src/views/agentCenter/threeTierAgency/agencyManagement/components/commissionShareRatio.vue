<!--
 * @Author: your name
 * @Date: 2024-03-16 17:23:41
 * @LastEditors: your name
 * @LastEditTime: 2024-04-02 15:46:40
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\threeTierAgency\agencyManagement\components\commissionShareRatio.vue
-->
<script setup lang="ts">
    import { postsaveAgentCommissionRate } from '@/api';
    import { useCustomForm, useCustomModal } from '@/hooks';
    interface Props {
        show: boolean;
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const props = withDefaults(defineProps<Props>(), {
        show: false,
        curItemdetail: {},
    });

    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const { title, showModal, modalLoading, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑佣金分成比')],
    });

    const params = ref({
        gameVenueRebate: [] as {
            venueId: number | null | undefined;
            rebateRatio: number | null | undefined;
            gameVenueNameCn: string | undefined;
        }[],
    });

    const { formRef, submit } = useCustomForm();

    const createAgent = async () => {
        setModalLoading(true);
        try {
            await postsaveAgentCommissionRate({ params: params.value.gameVenueRebate });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
            ('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const TIPSMESSAGE = {
        1: t('*温馨提示：该分成比决定自己分的多少比例的佣金，剩余的就是区域代和基层代理获得的'),
        2: t('*温馨提示：该分成比决定自己分的多少比例的佣金，剩余的就是基层代理获得的佣金'),
    };
    const handleInit = () => {
        params.value.gameVenueRebate = props.curItemdetail.map((item: any) => ({ ...item }));
    };
</script>

<template>
    <CustomModal v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit" class="w-500">
        <CustomForm ref="formRef" :model="params" require-mark-placement="left" @handle="createAgent">
            <template v-if="params.gameVenueRebate.length">
                <n-form-item
                    v-for="(item, index) in params.gameVenueRebate"
                    :key="index"
                    :label="item.gameVenueNameCn"
                    :required="true"
                    :path="`gameVenueRebate[${index}].rebateRatio`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入')}`,
                        trigger: ['input', 'blur'],
                        type: 'number',
                    }">
                    <n-input-number v-model:value="item.rebateRatio" :precision="2" :max="99" :showButton="false">
                        <template #suffix>%</template>
                    </n-input-number>
                </n-form-item>
            </template>
            <!-- <n-text class="text-5xl text-red-500">{{ TIPSMESSAGE[props.agentType] }}</n-text> -->
        </CustomForm>
    </CustomModal>
</template>
