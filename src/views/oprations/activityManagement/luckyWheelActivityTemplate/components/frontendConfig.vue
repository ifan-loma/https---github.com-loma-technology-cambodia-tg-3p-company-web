<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { useCustomForm } from '@/hooks';
    import { useLoading } from '@/hooks';

    interface Props {
        curItemdetail: any;
    }
    interface Emits {
        (e: 'update:data', val: any, val2: any): void;
    }

    const { t } = useI18n();

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const formData = ref(props.curItemdetail);

    const { formRef, validate } = useCustomForm();

    const rules: FormRules = {
        appMainPic: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传APP主图'),
            },
        ],
        appListPic: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传APP列表图表'),
            },
        ],
        pcMainPic: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传PC主图'),
            },
        ],
        pcListPic: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传PC列表图表'),
            },
        ],
    };

    // const updateParentData = () => {
    //     emit('update:data', formData.value, 'frontend');
    // };
    defineExpose({
        validate,
    });
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-450">
        <CustomForm ref="formRef" :model="formData" :rules="rules">
            <h1 class="mb-20 flex-y-center text-16">{{ $t('APP') }}</h1>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('APP主图')" path="appMainPic" :required="true">
                    <Customupload v-model:src="formData.appMainPic" @finish="validate" />

                    <div class="text-12 color-#d03030">
                        {{ $t('请上传图片！支持png,jpg,图片大小不超过5M') }}
                    </div>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('APP列表图')" path="appListPic" :required="true">
                    <Customupload v-model:src="formData.appListPic" @finish="validate" />
                    <div class="text-12 color-#d03030">
                        {{ $t('请上传图片！支持png,jpg,图片大小不超过5M') }}
                    </div>
                </n-form-item-gi>
            </n-grid>
            <n-divider />
            <h1 class="mb-20 flex-y-center text-16">{{ $t('PC') }}</h1>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('PC主图')" path="pcMainPic" :required="true">
                    <Customupload v-model:src="formData.pcMainPic" @finish="validate" />
                    <div class="text-12 color-#d03030">
                        {{ $t('请上传图片！支持png,jpg,图片大小不超过5M') }}
                    </div>
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('PC列表图')" path="pcListPic" :required="true">
                    <Customupload v-model:src="formData.pcListPic" @finish="validate" />
                    <div class="text-12 color-#d03030">
                        {{ $t('请上传图片！支持png,jpg,图片大小不超过5M') }}
                    </div>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </n-card>
</template>

<style lang="scss" scoped></style>
