<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { gameVenueSave, gameVenueUpdate, postqueryactivitiesList, postquerygameCategoryDropDown } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: any;
        redirectList: any;
        crouselList: any;
        carouselCategory: number;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const optionList = ref([]);
    const initialParams: Request_API.saveUpdateadvertisementParans = {
        carouselName: '',
        carouselAreaId: null,
        timeLimitType: 1,
        addedTime: '',
        removedTime: '',
        isRedirect: 1,
        redirectTypeId: 3,
        redirectUrl: '',
        carouselImagePath: '',
        status: 1,
        carouselCategory: props.carouselCategory,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增游戏场馆'), t('编辑游戏场馆')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveUpdateadvertisementParans>(initialParams, props);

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
        carouselImagePath: [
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

    const handleChange = async (val: number) => {
        if (val === 1) {
            const { datas } = await postquerygameCategoryDropDown({ params: { paramsFlag: 1 } });
            optionList.value = datas ? datas : [];
        } else if (val === 4) {
            const { datas } = await postqueryactivitiesList({ params: {} });
            optionList.value = datas ? datas.data : [];
        }
    };
    const handleSelect = (val: number) => {
        console.log('val', val);
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('轮播图排序')" path="carouselAreaId">
                <n-select
                    v-model:value="params.carouselAreaId"
                    :placeholder="$t('请输入中文名称')"
                    :options="crouselList"
                    value-field="id"
                    label-field="areaName" />
            </n-form-item>
            <n-form-item :label="$t('轮播图名称')" path="carouselName">
                <CustomInput v-model:value="params.carouselName" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('轮播图时效')" path="timeLimitType">
                <n-select v-model:value="params.timeLimitType" :options="timeTypeList" />
            </n-form-item>

            <n-form-item :label="$t('上架时间')" path="time">
                <n-date-picker v-model:value="range" type="datetimerange" />
            </n-form-item>

            <n-form-item :label="$t('是否跳转')" path="isRedirect">
                <n-select v-model:value="params.isRedirect" :options="jumpTargetList" />
            </n-form-item>
            <template v-if="params.isRedirect">
                <n-form-item :label="$t('跳转目标')" path="redirectTypeId">
                    <n-select
                        v-model:value="params.redirectTypeId"
                        :options="redirectList"
                        value-field="id"
                        label-field="redirectTypeName"
                        @update:value="handleChange" />
                </n-form-item>
                <template v-if="params.redirectTypeId === 1">
                    <n-form-item :label="$t('游戏')" path="gameVenueNameEn">
                        <n-select
                            v-model:value="params.gameVenueNameEn"
                            :options="optionList"
                            @update:value="handleSelect"
                            label-field="categoryNameCn"
                            value-field="id" />
                    </n-form-item>
                </template>
                <template v-else-if="params.redirectTypeId === 4">
                    <n-form-item :label="$t('活动')" path="redirectUrl">
                        <n-select
                            v-model:value="params.gameVenueNameEn"
                            :options="optionList"
                            @update:value="handleSelect"
                            label-field="activeName"
                            value-field="activeId" />
                    </n-form-item>
                </template>
                <template v-else>
                    <n-form-item :label="$t('URL链接')" path="redirectUrl">
                        <CustomInput v-model:value="params.redirectUrl" :placeholder="$t('请输入')" />
                    </n-form-item>
                </template>
            </template>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="24" :label="$t('请输入')" path="carouselImagePath">
                    <Customupload v-model:src="params.carouselImagePath" @finish="validate" />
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
