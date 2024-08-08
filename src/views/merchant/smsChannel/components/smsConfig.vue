<!--
 * @Author: your name
 * @Date: 2024-08-02 19:07:07
 * @LastEditors: your name
 * @LastEditTime: 2024-08-08 17:18:50
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\merchant\smsChannel\components\smsConfig.vue
-->
<script setup lang="ts">
    import { FormInst } from 'naive-ui';
    import { addOrUpdateSmsChannelConfig } from '~/src/api';
    import { useCustomModal } from '~/src/hooks';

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

    const formRefs = ref<any[]>([]);
    const { showModal } = useCustomModal(props, emit);
    const setFormRef = (index: number) => {
        formRefs.value[index] = ref<FormInst | null>(null);
        return formRefs.value[index];
    };

    const save = (item: any, index: number) => {
        formRefs.value[index].value[0].validate(async (valid: any) => {
            if (!valid) {
                try {
                    props.dataList[index].loading = true;
                    await addOrUpdateSmsChannelConfig({
                        params: {
                            merchantId: props.dataList[index].merchantId,
                            smsChannelId: props.dataList[index].smsChannelId,
                            smsChannelConfig: item.config,
                        },
                    });
                    window.$notification?.success({ title: t('保存成功'), duration: 1000 });
                    showModal.value = false;
                } finally {
                    props.dataList[index].loading = false;
                }
            }
        });
    };
</script>

<template>
    <n-drawer v-model:show="showModal" :width="502" placement="right">
        <n-drawer-content :title="$t('短信通道配置')" closable>
            <n-card :title="item.name" v-for="(item, index) in dataList" :key="index" class="mb-25">
                <n-form :ref="setFormRef(index)" :model="item">
                    <n-form-item
                        v-for="(it, i) in item.config"
                        :key="i"
                        :label="it.paramName"
                        :path="`config[${i}].paramValue`"
                        :rule="{
                            required: it.isRequire,
                            message: `${$t('请输入')}${it.paramName}`,
                            trigger: ['input', 'blur'],
                        }">
                        <n-input v-model:value="it.paramValue" />
                    </n-form-item>
                    <n-button type="primary" :loading="item.loading" @click="save(item, index)">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('保存') }}
                    </n-button>
                </n-form>
            </n-card>
        </n-drawer-content>
    </n-drawer>
</template>

<style scoped></style>
