<script setup lang="ts">
    import { savePayerConfig } from '@/api';
    import { useCustomModal } from '@/hooks';

    const { t } = useI18n();
    const props = defineProps<{
        show: boolean;
        dataList: any;
    }>();

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const emit = defineEmits<Emits>();

    const fromRefMap = ref<any>({});
    const { showModal } = useCustomModal(props, emit);

    const setFormRef = (el: any, index: number) => {
        if (el) {
            fromRefMap.value[`From_Ref_${index}`] = el;
        }
    };

    const save = (item: any, index: number) => {
        fromRefMap.value[`From_Ref_${index}`].validate(async (valid: any) => {
            if (!valid) {
                try {
                    (props.dataList as any)[index].loading = true;
                    await savePayerConfig({
                        params: {
                            merchantId: props.dataList[index].merchantId,
                            providerId: props.dataList[index].id,
                            merchantProviderConfigCoList: item.config,
                        },
                    });
                    emit('update:show', false);
                    window.$notification?.success({ title: t('save_successful'), duration: 1000 });
                } finally {
                    (props.dataList as any)[index].loading = false;
                }
            }
        });
    };
</script>

<template>
    <n-drawer v-model:show="showModal" :width="502" placement="right" :mask-closable="false">
        <n-drawer-content :title="$t('payment_channel_conf')" closable>
            <n-card v-for="(item, index) in dataList" :key="index" class="mb-25">
                <template #header>
                    <div class="flex items-center">
                        <n-avatar :src="item.payerIcon" round :size="32" />
                        <span class="ml-8">{{ item.payerName }}</span>
                    </div>
                </template>
                <n-form :ref="(el:any)=>setFormRef(el,index)" :model="dataList[index]">
                    <n-form-item
                        v-for="(item2, i) in item.config"
                        :key="i"
                        :label="item2.paramName"
                        :path="`config[${i}].paramValue`"
                        :rule="{
                            required: item2.isRequire,
                            message: `${$t('please_enter')}${item2.paramName}`,
                            trigger: ['input', 'blur'],
                        }">
                        <n-input v-model:value="item2.paramValue" />
                    </n-form-item>
                    <n-button type="primary" :loading="item.loading" @click="save(item, index)">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </n-form>
            </n-card>
        </n-drawer-content>
    </n-drawer>
</template>
