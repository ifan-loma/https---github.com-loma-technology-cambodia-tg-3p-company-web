<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { gameVenueSave, gameVenueUpdate } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: any;
        redirectList: any;
        crouselList: any;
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

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增游戏场馆'), t('编辑游戏场馆')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.GameVenue>(initialParams, props);

    const jumpTargetList = [
        { label: t('跳转'), value: 1 },
        { label: t('不跳转'), value: 0 },
    ];
    const timeTypeList = [
        { label: t('限时'), value: 1 },
        { label: t('永久'), value: 2 },
    ];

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
            if (isEdit.value) {
                await gameVenueUpdate({ params: params.value });
            } else {
                await gameVenueSave({ params: params.value });
            }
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
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('轮播图排序')" path="gameVenueNameCn">
                <n-select
                    v-model:value="params.gameVenueNameCn"
                    :placeholder="$t('请输入中文名称')"
                    :options="crouselList"
                    value-field="id"
                    label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('轮播图名称')" path="gameVenueNameCn">
                <CustomInput v-model:value="params.gameVenueNameCn" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('轮播图时效')" path="gameVenueNameEn">
                <n-select v-model:value="params.gameVenueNameEn" :options="timeTypeList" />
            </n-form-item>

            <n-form-item :label="$t('上架时间')" path="gameCategoryId">
                <n-date-picker v-model:value="range" type="datetimerange" />
            </n-form-item>

            <n-form-item :label="$t('是否跳转')" path="gameVenueNameEn">
                <n-select v-model:value="params.isRedirect" :options="jumpTargetList" />
            </n-form-item>
            <n-form-item :label="$t('跳转目标')" path="gameVenueNameEn">
                <n-select v-model:value="params.gameVenueNameEn" ::options="redirectList" value-field="id" label-field="redirectTypeName" />
            </n-form-item>
            <template v-if="params.isRedirect">
                <n-form-item :label="$t('游戏')" path="gameVenueNameEn">
                    <n-select v-model:value="params.gameVenueNameEn" :options="[]" />
                </n-form-item>
            </template>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('PC游戏图标')" path="gameImgPc">
                    <Customupload v-model:src="params.gameImgPc" @finish="validate" />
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
