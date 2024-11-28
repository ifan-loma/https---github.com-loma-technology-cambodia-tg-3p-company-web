<script lang="ts" setup>
    import { updateMerchantGameCategory } from '@/api';
    import { useCustomForm, useCustomModal, useLangLabel, useParams } from '@/hooks';
    interface Props {
        curItemdetail: Partial<Request_API.GameCategory>;
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const { languageList } = useLangLabel();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        gameCategoriesId: undefined,
        list: [] as any,
        categoryName: '', //游戏分类名称中文 Game category name in Chinese
        iconPc: '', //游戏分类pc图标 Game Category pc Icon
        iconApp: '', //游戏分类App图标 Game Category App Icon
        isEnabled: 1, //是否启用(1-启用 2-不启用),默认启用
        categorySort: 1, //分类排序值(整数) Classification sort value (integer)
        // gameCategoryId: null, //绑定游戏分类id 唯一标识
    };

    const { t } = useI18n();
    const CustomuploadRef = ref<any[]>([]);

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams } = useParams(PARAMS, props);

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateMerchantGameCategory({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;

            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const _generateParams = () => {
        generateParams();
        params.value.list = [];
        languageList.value.forEach(item => {
            params.value.list.push({
                languageCode: item.languageCode,
                languageName: item.languageName,
                categoryName: '',
                iconApp: '',
                iconPc: '',
            });
        });
        const list = props.curItemdetail.list || [];
        if (list.length) {
            list.forEach((item: any) => {
                const i = params.value.list.find((listItem: any) => listItem.languageCode === item.languageCode);
                if (i) {
                    i.categoryName = item.categoryName;
                    i.iconApp = item.iconApp;
                    i.iconPc = item.iconPc;
                }
            });
        }
    };

    const replaceIcon = (type, item: any) => {
        params.value.list.forEach((listItem: any) => {
            type === 'app' ? (listItem.iconApp = item.iconApp) : (listItem.iconPc = item.iconPc);
        });
    };

    const clearImg = () => {
        CustomuploadRef.value.forEach((item: any) => {
            item.clean();
        });
    };

    watch(
        () => showModal.value,
        n => {
            if (n) {
                _generateParams();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="1400" placement="right" :mask-closable="false">
        <n-drawer-content closable>
            <template #header>
                {{ $t('edit_category') }}
            </template>
            <CustomForm ref="formRef" :model="params" @handle="postData" require-mark-placement="left">
                <n-card :title="$t('category_name')" size="small" class="mb-25">
                    <n-grid :cols="4">
                        <n-form-item-gi
                            :label="item.languageName"
                            :path="`list[${index}].categoryName`"
                            v-for="(item, index) in params.list"
                            :key="index"
                            :rule="{
                                required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                message: `${item.languageName}-${$t('category_name_cannot')}`,
                                trigger: ['input', 'blur'],
                            }">
                            <CustomInput v-model:value="item.categoryName" :placeholder="item.languageName" class="!w-200" />
                        </n-form-item-gi>
                    </n-grid>
                </n-card>
                <n-grid :cols="3">
                    <n-form-item-gi :label="$t('category_sorting')" path="categorySort">
                        <n-input-number class="w-200" v-model:value="params.categorySort" :min="1" />
                    </n-form-item-gi>
                    <n-form-item-gi :label="$t('category_status')">
                        <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :required="true" path="isEnabled">
                            <n-space>
                                <n-radio :value="1">{{ $t('enable') }}</n-radio>
                                <n-radio :value="2">{{ $t('disable') }}</n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-form-item-gi>
                </n-grid>
                <n-card :title="$t('category_icon')" size="small">
                    <n-space vertical class="mb-20">
                        <div class="text-12 color-#d03030">
                            <p>{{ $t('please_upload_an_image') }}</p>
                            <p>
                                {{ $t('image_size') }}
                            </p>
                            <n-button type="primary" @click="clearImg">{{ $t('one-click_clear') }}</n-button>
                        </div>
                    </n-space>
                    <n-grid :cols="3">
                        <n-form-item-gi
                            :label="item.languageName"
                            v-for="(item, index) in params.list"
                            :key="index"
                            label-placement="top"
                            label-align="left">
                            <div class="w-100% flex">
                                <n-form-item
                                    class="w-40%"
                                    :path="`list[${index}].iconPc`"
                                    :label="'PC' + $t('category_icon')"
                                    label-placement="top"
                                    label-align="left"
                                    :rule="{
                                        required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                        message: `${item.languageName}-${$t('category_icon_cannot')}`,
                                        trigger: ['input', 'blur'],
                                    }">
                                    <template #label v-if="['zh-CN', 'en-US'].includes(item.languageCode)">
                                        <span class="mr-10">{{ 'PC' + $t('category_icon') }}</span>
                                        <n-tooltip>
                                            <template #trigger>
                                                <n-button size="small" :disabled="!item.iconPc" type="info" @click="replaceIcon('pc', item)">
                                                    {{ $t('fill') }}
                                                </n-button>
                                            </template>
                                            {{ $t('use_this') }}
                                        </n-tooltip>
                                    </template>
                                    <Customupload ref="CustomuploadRef" v-model:src="item.iconPc" @finish="validate" />
                                </n-form-item>
                                <n-form-item
                                    class="w-40%"
                                    :path="`list[${index}].iconApp`"
                                    :label="'APP' + $t('category_icon')"
                                    label-placement="top"
                                    label-align="left"
                                    :rule="{
                                        required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                        message: `${item.languageName}-${$t('category_icon_cannot')}`,
                                        trigger: ['input', 'blur'],
                                    }">
                                    <template #label v-if="['zh-CN', 'en-US'].includes(item.languageCode)">
                                        <span class="mr-10">{{ 'APP' + $t('category_icon') }}</span>
                                        <n-tooltip>
                                            <template #trigger>
                                                <n-button size="small" :disabled="!item.iconApp" type="info" @click="replaceIcon('app', item)">
                                                    {{ $t('fill') }}
                                                </n-button>
                                            </template>
                                            {{ $t('use_this') }}
                                        </n-tooltip>
                                    </template>
                                    <Customupload ref="CustomuploadRef" v-model:src="item.iconApp" @finish="validate" />
                                </n-form-item>
                            </div>
                        </n-form-item-gi>
                    </n-grid>
                </n-card>
            </CustomForm>

            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
