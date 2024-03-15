<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { gameVenueUpdate } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.GameVenue>;
        allGameCategoryList: Request_API.GameCategory[];
        gameVenueWalletList: Request_API.GameVenueWallet[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const initialParams: Request_API.GameVenue = {
        id: undefined,
        gameVenueNameCn: undefined,
        gameVenueNameEn: undefined,
        gameCategoryId: undefined,
        walletId: undefined,
        sort: undefined,
        status: 0,
        merchantStatus: 0,
        gameImgPc: '',
        gameImgApp: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑游戏场馆')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.GameVenue>(initialParams, props);

    const rules: FormRules = {
        gameVenueNameCn: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('游戏名不能为空'),
            },
        ],
        gameVenueNameEn: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('游戏名不能为空'),
            },
        ],
        gameImgPc: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传PC游戏图标'),
            },
        ],
        sort: [
            {
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],
        gameImgApp: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传移动端游戏图标'),
            },
        ],
        gameCategoryId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('请选择游戏分类'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            const Params = {
                id: params.value.id,
                sort: params.value.sort,
                merchantStatus: params.value.merchantStatus,
                gameImgPc: params.value.gameImgPc,
                gameImgApp: params.value.gameImgApp,
            };
            await gameVenueUpdate({ params: Params });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
    };

    const handleInit = () => {
        props.curItemdetail.id ? generateParams() : handleInitParams();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-800" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('中文名称')" path="gameVenueNameCn">
                    <CustomInput v-model:value="params.gameVenueNameCn" :placeholder="$t('请输入中文名称')" :disabled="true" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('英文名称')" path="gameVenueNameEn">
                    <CustomInput v-model:value="params.gameVenueNameEn" :placeholder="$t('请输入英文名称')" :disabled="true" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('所属分类')" path="gameCategoryId">
                    <n-select
                        v-model:value="params.gameCategoryId"
                        label-field="categoryNameCn"
                        value-field="id"
                        :options="(allGameCategoryList as [])"
                        :disabled="true" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('所属钱包')" path="walletId">
                    <n-select
                        v-model:value="params.walletId"
                        label-field="walletNameZh"
                        value-field="id"
                        :options="(gameVenueWalletList as [])"
                        :disabled="true" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('排序')" path="sort">
                    <CustomInput-number class="w-100%" v-model:value="params.sort" :min="0" :showButton="false" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('总控状态')" path="sort">
                    <template>
                        <NTag type="success" v-if="params.status === 0">{{ t('启用') }}</NTag>
                        <NTag type="warning" v-else-if="params.status === 1">{{ t('维护中') }}</NTag>
                        <NTag type="error" v-else>{{ t('下架') }}</NTag>
                    </template>
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.merchantStatus" name="status" :required="true" path="status">
                    <n-space>
                        <n-radio
                            :value="0"
                            :disabed="!params.status"
                            :checked="props.curItemdetail.id && props.curItemdetail.merchantStatus == 0 ? true : false">
                            {{ $t('启用') }}
                        </n-radio>
                        <n-radio
                            :value="1"
                            :disabed="!params.status"
                            :checked="props.curItemdetail.id && props.curItemdetail.merchantStatus == 1 ? true : false">
                            {{ $t('维护') }}
                        </n-radio>
                        <n-radio
                            :value="2"
                            :disabed="!params.status"
                            :checked="props.curItemdetail.id && props.curItemdetail.merchantStatus == 2 ? true : false">
                            {{ $t('下架') }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('PC游戏图标')" path="gameImgPc">
                    <Customupload v-model:src="params.gameImgPc" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('移动端游戏图标')" path="gameImgApp">
                    <Customupload v-model:src="params.gameImgApp" @finish="validate" />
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
