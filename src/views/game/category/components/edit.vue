<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-07-17 17:18:14
 * @LastEditors: your name
 * @LastEditTime: 2024-08-02 17:16:37
 * @FilePath: \kk-merchant-web-vue\src\views\game\category\components\edit.vue
-->
<script lang="ts" setup>
    import { updateMerchantGameCategory } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams = {
        id: undefined,
        merchantId: undefined,
        gameCategoriesId: '',
        categoryNameCn: '',
        categoryNameEn: '',
        iconPc: '',
        iconApp: '',
        isEnabled: 0,
        categorySort: 0,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑游戏分类')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams } = useParams(initialParams, props);

    const rules: FormRules = {
        categoryNameCn: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('中文名称不能为空'),
            },
        ],
        categoryNameEn: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('英文名称不能为空'),
            },
        ],
        categorySort: [
            {
                type: 'number',
                required: true,
                message: t('排序值不能为空'),
                trigger: ['blur', 'input'],
            },
        ],
        gameImgPc: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传PC游戏图标'),
            },
        ],

        gameImgApp: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传移动端游戏图标'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateMerchantGameCategory({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        generateParams();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-800" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('中文名称')" path="categoryNameCn">
                    <CustomInput v-model:value="params.categoryNameCn" :placeholder="$t('中文名称')" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('英文名称')" path="categoryNameEn">
                    <CustomInput v-model:value="params.categoryNameEn" :placeholder="$t('英文名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('排序')" path="categorySort">
                    <n-input-number class="w-100%" v-model:value="params.categorySort" :min="1" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('状态')" :required="true">
                    <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :required="true" path="isEnabled">
                        <n-space>
                            <n-radio :value="1">{{ $t('启用') }}</n-radio>
                            <n-radio :value="2">{{ $t('禁用') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="'PC' + $t('分类图标')" path="iconPc">
                    <Customupload v-model:src="params.iconPc" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="'APP' + $t('分类图标')" path="iconApp">
                    <Customupload v-model:src="params.iconApp" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <n-space vertical align="center">
            <div class="text-12 color-#d03030">
                {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
            </div>
        </n-space>
    </CustomModal>
</template>
