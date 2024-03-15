<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { gameSave, gameUpdate } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.Game>;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const router = useRoute();

    const initialParams: Request_API.Game = {
        id: undefined,
        gameVenueId: parseInt(router.params.gameVenueId as string),
        gameNameCn: undefined,
        gameNameEn: undefined,
        gameIconCn: undefined,
        gameIconEn: undefined,
        gameSort: undefined,
        gameCode: undefined,
        gameEnable: 0,
        gameIconPc: '',
        gameIconApp: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('添加奖品'), t('编辑奖品')],
    });
    const { formRef, validate, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.Game>(initialParams, props);

    const rules: FormRules = {
        gameNameCn: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('游戏名不能为空'),
            },
        ],
        gameNameEn: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('游戏名不能为空'),
            },
        ],
        gameSort: [
            {
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],
        gameCode: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('编码不能为空'),
            },
        ],
        gameIconPc: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传PC游戏图标'),
            },
        ],
        gameIconApp: [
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
            if (isEdit.value) {
                await gameUpdate({ params: params.value });
            } else {
                await gameSave({ params: params.value });
            }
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
    <CustomModal v-model:show="showModal" class="w-800" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('位置')" path="gameNameCn" :required="true">
                    <CustomInput v-model:value="params.gameNameCn" :placeholder="$t('请输入中文名称')" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('奖品中文名称')" path="gameNameEn" :required="true">
                    <CustomInput v-model:value="params.gameNameEn" :placeholder="$t('请输入英文名称')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('奖品英文名称')" path="gameSort">
                    <n-input-number class="w-100%" v-model:value="params.gameSort" :min="0" :showButton="false" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('奖品柬文名称')" path="gameCode" :required="true">
                    <CustomInput v-model:value="params.gameCode" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('奖品类型')" path="gameSort">
                    <n-select class="w-100%" v-model:value="params.gameSort" :options="[]" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('金额')" path="gameCode" :required="true">
                    <CustomInput v-model:value="params.gameCode" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('免费转中奖概率权重')" path="gameSort">
                    <CustomInput-number class="w-100%" v-model:value="params.gameSort" :min="0" :showButton="false" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('超级转中奖概率权重')" path="gameCode" :required="true">
                    <CustomInput v-model:value="params.gameCode" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </CustomModal>
</template>
