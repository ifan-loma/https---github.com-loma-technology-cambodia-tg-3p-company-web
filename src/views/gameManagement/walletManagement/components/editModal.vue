<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { postgeneralControlWalletSaveOrUpdate } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.generalControlWalletResult>;
        merchantList: Request_API.merchantNameAndCodeRes[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.saveGeneralControlWalletParams = {
        id: null,
        walletNameCn: '',
        walletNameEn: '',
        walletStatus: 1,
        walletSort: null,
        walletImgPc: '',
        walletImgApp: '',
        controlStatus: 1,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑游戏钱包')],
    });

    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveGeneralControlWalletParams>(initialParams, props);

    const rules: FormRules = {
        walletNameCn: {
            required: true,
            trigger: ['input', 'blur'],
            message: t('钱包名不能为空'),
        },
        walletNameEn: {
            required: true,
            trigger: ['input', 'blur'],
            message: t('钱包名不能为空'),
        },
        walletSort: [
            {
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],
        walletImgPc: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传中文游戏图标'),
            },
        ],
        walletImgApp: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传英文游戏图标'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await postgeneralControlWalletSaveOrUpdate({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : initParams();
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('中文名称')" path="walletNameCn">
                    <CustomInput v-model:value="params.walletNameCn" :placeholder="$t('请输入中文名称')" :disabled="true" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('英文名称')" path="walletNameEn">
                    <CustomInput v-model:value="params.walletNameEn" :placeholder="$t('请输入英文名称')" :disabled="true" />
                </n-form-item-gi>
            </n-grid>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('排序')" path="walletSort">
                    <n-input-number v-model:value="params.walletSort" :min="1" :showButton="false" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('总控状态')" path="walletSort">
                    <NTag type="success" v-if="params.controlStatus">{{ t('启用') }}</NTag>
                    <NTag type="warning" v-else>{{ t('维护') }}</NTag>
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('状态')">
                <n-radio-group v-model:value="params.walletStatus" name="walletStatus">
                    <n-space>
                        <n-radio
                            :value="1"
                            :checked="props.curItemdetail.id && props.curItemdetail.walletStatus == 1 ? true : false"
                            :disabled="!params.controlStatus">
                            {{ $t('启用') }}
                        </n-radio>
                        <n-radio
                            :value="0"
                            :checked="props.curItemdetail.id && props.curItemdetail.walletStatus == 0 ? true : false"
                            :disabled="!params.controlStatus">
                            {{ $t('下架') }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('中文游戏图标')" path="walletImgPc" :required="true">
                    <Customupload v-model:src="params.walletImgPc" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('英文游戏图标')" path="walletImgApp" :required="true">
                    <Customupload v-model:src="params.walletImgApp" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <n-space vertical align="center" mb-10>
            <div class="text-12 color-#d03030">
                {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
            </div>
        </n-space>
    </CustomModal>
</template>
