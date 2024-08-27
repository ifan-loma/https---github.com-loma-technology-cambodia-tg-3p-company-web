<script lang="ts" setup>
    import { queryMerchantGameCategoryList, updateMerchantGameVenueManagement } from '@/api';
    import { useAllGameVenueList, useCustomForm, useCustomModal, useParams } from '@/hooks';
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
        gameVenueName: undefined,
        gameCategoryId: undefined,
        sort: 1,
        popularSort: 1,
        isEnabled: 0,
        gameMode: false,
        gameLog: '',
        gameImgPc: '',
        gameImgApp: '',
        gameVenueCode: '',
        iconApp: '',
        languageCode: '',
        oneClickModification: 1,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('编辑游戏场馆')],
    });
    const { setGameVenueList } = useAllGameVenueList();
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams } = useParams(initialParams, props);
    const allGameCategoryList = ref<Request_API.GameCategory[]>([]);

    const getGameCategoryList = async () => {
        const { datas } = await queryMerchantGameCategoryList({ params: {} });
        allGameCategoryList.value = datas ? datas : [];
    };

    const rules: FormRules = {
        gameVenueName: [{ required: true, trigger: ['blur', 'input'], message: t('游戏场馆不能为空') }],
        gameVenueCode: [{ required: true, trigger: ['blur', 'input'], message: t('游戏编码不能为空') }],
        gameImgPc: [{ required: true, trigger: ['blur', 'input'], message: t('请上传PC游戏图标') }],
        gameImgApp: [{ required: true, trigger: ['blur', 'input'], message: t('请上传移动端游戏图标') }],
        gameLog: [{ required: true, trigger: ['blur', 'input'], message: t('请上传游戏Logo') }],
        sort: [{ type: 'number', message: t('排序值不能为空'), trigger: ['blur', 'input'] }],
        popularSort: [{ type: 'number', message: t('热门排序值不能为空'), trigger: ['blur', 'input'] }],
        gameCategoryId: [{ type: 'number', required: true, trigger: ['blur', 'input'], message: t('请选择游戏分类') }],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateMerchantGameVenueManagement({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            setGameVenueList();
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        generateParams();
        params.value.oneClickModification = 1;
        getGameCategoryList();
    };
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-800" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('游戏场馆')" path="gameVenueName">
                    <CustomInput v-model:value="params.gameVenueName" :placeholder="$t('游戏场馆')" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('所属分类')" path="gameCategoryId">
                    <n-select
                        v-model:value="params.gameCategoryId"
                        label-field="categoryNameCn"
                        value-field="id"
                        :options="(allGameCategoryList as [])" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('游戏编码')" path="gameVenueCode">
                    <n-input disabled v-model:value="params.gameVenueCode" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="12" :label="$t('排序')" path="sort">
                    <n-input-number class="w-100%" v-model:value="params.sort" :min="1" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('热门排序')" path="popularSort">
                    <n-input-number class="w-100%" v-model:value="params.popularSort" :min="0" />
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('游戏模式')" path="gameMode">
                <n-radio-group v-model:value="params.gameMode" :disabled="!curItemdetail.isSubGame">
                    <n-space>
                        <n-radio :value="false">{{ $t('大厅') }}</n-radio>
                        <n-radio :value="true">{{ $t('子游戏') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :required="true" path="isEnabled">
                    <n-space>
                        <n-radio :value="0">{{ $t('启用') }}</n-radio>
                        <n-radio :value="1">{{ $t('维护') }}</n-radio>
                        <n-radio :value="2">{{ $t('下架') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('是否一键修改所有语言')" path="oneClickModification">
                <n-radio-group v-model:value="params.oneClickModification">
                    <n-space>
                        <n-radio :value="1">{{ $t('是') }}</n-radio>
                        <n-radio :value="0">{{ $t('否') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="8" :label="$t('游戏Logo')" path="gameLog">
                    <Customupload v-model:src="params.gameLog" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="8" :label="$t('PC游戏图标')" path="gameImgPc">
                    <Customupload v-model:src="params.gameImgPc" @finish="validate" />
                </n-form-item-gi>
                <n-form-item-gi :span="8" :label="$t('移动端游戏图标')" path="gameImgApp">
                    <Customupload v-model:src="params.gameImgApp" @finish="validate" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <n-space vertical align="center">
            <div class="text-12 color-#d03030">
                {{ $t('请上传大小不超过1MB格式为png/jpg/jpeg的图片') }}
                {{ $t('图片大小比例为1:1') }}
            </div>
        </n-space>
    </CustomModal>
</template>
