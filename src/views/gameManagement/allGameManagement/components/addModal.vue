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
        status: 0,
        merchantStatus: 0,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增游戏'), t('编辑游戏')],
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
                <n-form-item-gi :span="12" :label="$t('中文名称')" path="gameNameCn" :required="true">
                    <n-input v-model:value="params.gameNameCn" :placeholder="$t('请输入中文名称')" :disabled="true" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('英文名称')" path="gameNameEn" :required="true">
                    <n-input v-model:value="params.gameNameEn" :placeholder="$t('请输入英文名称')" :disabled="true" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('排序')" path="gameSort">
                    <n-input-number class="w-100%" v-model:value="params.gameSort" :min="0" :showButton="false" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('游戏编码')" path="gameCode" :required="true">
                    <n-input v-model:value="params.gameCode" :disabled="true" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('总控状态')" path="sort">
                    {{ params.gameEnable ? $t('启用') : $t('维护') }}
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.merchantStatus" name="gameEnable" path="gameEnable">
                    <n-space>
                        <n-radio
                            :value="0"
                            :disabled="!params.gameEnable"
                            :checked="props.curItemdetail.id && props.curItemdetail.merchantStatus == 0 ? true : false">
                            {{ $t('启用') }}
                        </n-radio>
                        <n-radio
                            :value="1"
                            :disabled="!params.gameEnable"
                            :checked="props.curItemdetail.id && props.curItemdetail.merchantStatus == 1 ? true : false">
                            {{ $t('维护') }}
                        </n-radio>
                        <n-radio
                            :value="2"
                            :disabled="!params.gameEnable"
                            :checked="props.curItemdetail.id && props.curItemdetail.merchantStatus == 2 ? true : false">
                            {{ $t('下架') }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('PC游戏图标')" path="gameIconPc" :required="true">
                    <Customupload v-model:src="params.gameIconPc" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('移动端游戏图标')" path="gameIconApp" :required="true">
                    <Customupload v-model:src="params.gameIconApp" @finish="validate" />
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
