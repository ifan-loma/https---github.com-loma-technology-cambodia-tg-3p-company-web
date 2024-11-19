<script lang="ts" setup>
    import { updateMerchantGameVenueManagement } from '@/api';
    import { useAllGameVenueList, useCustomForm, useCustomModal, useLangLabel, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
        allGameCategoryList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { languageList } = useLangLabel();

    const initialParams = {
        id: undefined,
        gameVenueName: undefined,
        gameCategoryId: undefined,
        updateGameCategoryId: undefined,
        sort: 1,
        popularSort: 1,
        isEnabled: 0,
        gameMode: false,
        gameLog: '',
        gameImgPc: '',
        gameImgApp: '',
        gameVenueCode: '',
        gameVenueId: '',
        iconApp: '',
        languageCode: '',
        oneClickModification: 1,
        list: [] as any[],
        rate: 0,
    };

    const { t } = useI18n();
    const CustomuploadRef = ref();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('edit_game')],
    });
    const { setGameVenueList } = useAllGameVenueList();
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams } = useParams(initialParams, props);

    const rules: FormRules = {
        gameVenueName: [{ required: true, trigger: ['blur', 'input'], message: t('game_venue_cannot') }],
        gameVenueCode: [{ required: true, trigger: ['blur', 'input'], message: t('game_code_cannot') }],
        gameImgPc: [{ required: true, trigger: ['blur', 'input'], message: t('please_upload_pc') }],
        gameImgApp: [{ required: true, trigger: ['blur', 'input'], message: t('please_upload_mobile') }],
        gameLog: [{ required: true, trigger: ['blur', 'input'], message: t('please_upload_game_logo') }],
        sort: [{ type: 'number', message: t('sorting_value'), trigger: ['blur', 'input'] }],
        popularSort: [{ type: 'number', message: t('popular_sorting_value'), trigger: ['blur', 'input'] }],
        gameCategoryId: [{ type: 'number', required: true, trigger: ['blur', 'input'], message: t('please_select_game_category') }],
        updateGameCategoryId: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_select_game_category'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await updateMerchantGameVenueManagement({ params: params.value });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
        params.value.updateGameCategoryId = params.value.gameCategoryId;
        params.value.list = [];
        languageList.value.forEach(item => {
            params.value.list.push({
                languageCode: item.languageCode,
                languageName: item.languageName,
                gameVenueName: '',
                gameImgPc: '',
                gameImgApp: '',
                gameLog: '',
            });
        });
        const list = props.curItemdetail.list || [];
        if (list.length) {
            list.forEach((item: any) => {
                const i = params.value.list.find((listItem: any) => listItem.languageCode === item.languageCode);
                if (i) {
                    i.gameVenueName = item.gameVenueName;
                    i.gameImgPc = item.gameImgPc;
                    i.gameImgApp = item.gameImgApp;
                    i.gameLog = item.gameLog;
                }
            });
        }
    };

    const clearImg = () => {
        CustomuploadRef.value.forEach((item: any) => {
            item.clean();
        });
    };

    const replaceIcon = (type, item: any) => {
        params.value.list.forEach((listItem: any) => {
            type === 'app'
                ? (listItem.gameImgApp = item.gameImgApp)
                : type === 'pc'
                ? (listItem.gameImgPc = item.gameImgPc)
                : (listItem.gameLog = item.gameLog);
        });
    };
    watch(
        () => showModal.value,
        n => {
            if (n) {
                handleInit();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="1400" placement="right" :mask-closable="false">
        <n-drawer-content closable>
            <template #header>
                {{ title }}
            </template>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-card :title="$t('venue_name')" size="small" class="mb-25">
                    <n-grid :cols="4">
                        <n-form-item-gi
                            :label="item.languageName"
                            :path="`list[${index}].gameVenueName`"
                            v-for="(item, index) in params.list"
                            :key="index"
                            :rule="{
                                required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                message: `${item.languageName}-${$t('venue_name_cannot')}`,
                                trigger: ['input', 'blur'],
                            }">
                            <CustomInput v-model:value="item.gameVenueName" :placeholder="item.languageName" class="!w-200" />
                        </n-form-item-gi>
                    </n-grid>
                </n-card>
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi :span="6" :label="$t('category')" path="updateGameCategoryId">
                        <n-select
                            v-model:value="params.updateGameCategoryId"
                            label-field="categoryName"
                            value-field="gameCategoriesId"
                            :options="(allGameCategoryList as [])" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="6" :label="$t('rate')" path="updateGameCategoryId">
                        <span>{{ params.rate }}%</span>
                        <!-- <NInputNumber v-model:value="" :min="0" precision="2"></NInputNumber> -->
                    </n-form-item-gi>
                    <n-form-item-gi :span="6" :label="$t('game_code')" path="gameVenueCode">
                        <span>{{ params.gameVenueCode }}</span>
                        <!-- <n-input disabled v-model:value="" /> -->
                    </n-form-item-gi>
                    <!-- <n-form-item-gi :span="6" :label="$t('game_mode')" path="gameMode">
                        <n-radio-group v-model:value="params.gameMode" :disabled="!curItemdetail.isSubGame">
                            <n-space>
                                <n-radio :value="false">{{ $t('lobby') }}</n-radio>
                                <n-radio :value="true">{{ $t('subgame') }}</n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-form-item-gi> -->
                </n-grid>
                <n-grid :cols="24" :x-gap="12">
                    <n-form-item-gi :span="8" :label="$t('popular_sorting')" path="popularSort">
                        <n-input-number class="w-100%" v-model:value="params.popularSort" :min="0" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="8" :label="$t('sort')" path="sort">
                        <n-input-number class="w-100%" v-model:value="params.sort" :min="1" />
                    </n-form-item-gi>
                    <n-form-item-gi :span="8" :label="$t('status')" path="gameMode">
                        <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :required="true" path="isEnabled">
                            <n-space>
                                <n-radio :value="0">{{ $t('enable') }}</n-radio>
                                <n-radio :value="1">{{ $t('maintenance') }}</n-radio>
                                <n-radio :value="2">{{ $t('off_the') }}</n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-form-item-gi>
                </n-grid>
                <n-card :title="$t('venue_image')" size="small" class="mb-25">
                    <n-space vertical class="mb-20">
                        <div class="text-12 color-#d03030">
                            <p>{{ $t('please_upload_an_image') }}</p>
                            <p>
                                {{ $t('image_size') }}
                            </p>
                            <n-button type="primary" @click="clearImg">{{ $t('one-click_clear') }}</n-button>
                        </div>
                    </n-space>
                    <n-grid :cols="2">
                        <n-form-item-gi
                            :label="item.languageName"
                            v-for="(item, index) in params.list"
                            :key="index"
                            label-placement="top"
                            label-align="left">
                            <div class="w-100% flex">
                                <n-form-item
                                    :rule="{
                                        required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                        message: `${item.languageName}-${$t('venue_name_cannot')}`,
                                        trigger: ['input', 'blur'],
                                    }"
                                    class="w-33%"
                                    :label="$t('game_logo')"
                                    :path="`list[${index}].gameLog`"
                                    label-placement="top"
                                    label-align="left">
                                    <template #label v-if="['zh-CN', 'en-US'].includes(item.languageCode)">
                                        <span class="mr-10">{{ $t('game_logo') }}</span>
                                        <n-tooltip>
                                            <template #trigger>
                                                <n-button size="small" :disabled="!item.gameLog" type="info" @click="replaceIcon('logo', item)">
                                                    {{ $t('fill') }}
                                                </n-button>
                                            </template>
                                            {{ $t('use_this') }}
                                        </n-tooltip>
                                    </template>
                                    <Customupload ref="CustomuploadRef" v-model:src="item.gameLog" @finish="validate" />
                                </n-form-item>
                                <n-form-item
                                    :rule="{
                                        required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                        message: `${item.languageName}-${$t('venue_name_cannot')}`,
                                        trigger: ['input', 'blur'],
                                    }"
                                    class="w-33%"
                                    :label="$t('pc_game')"
                                    :path="`list[${index}].gameImgPc`"
                                    label-placement="top"
                                    label-align="left">
                                    <template #label v-if="['zh-CN', 'en-US'].includes(item.languageCode)">
                                        <span class="mr-10">{{ $t('pc_game') }}</span>
                                        <n-tooltip>
                                            <template #trigger>
                                                <n-button size="small" :disabled="!item.gameImgPc" type="info" @click="replaceIcon('pc', item)">
                                                    {{ $t('fill') }}
                                                </n-button>
                                            </template>
                                            {{ $t('use_this') }}
                                        </n-tooltip>
                                    </template>
                                    <Customupload ref="CustomuploadRef" v-model:src="item.gameImgPc" @finish="validate" />
                                </n-form-item>
                                <n-form-item
                                    :rule="{
                                        required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                        message: `${item.languageName}-${$t('venue_name_cannot')}`,
                                        trigger: ['input', 'blur'],
                                    }"
                                    class="w-33%"
                                    :label="$t('mobile_game')"
                                    :path="`list[${index}].gameImgApp`"
                                    label-placement="top"
                                    label-align="left">
                                    <template #label v-if="['zh-CN', 'en-US'].includes(item.languageCode)">
                                        <span class="mr-10">{{ $t('mobile_game') }}</span>
                                        <n-tooltip>
                                            <template #trigger>
                                                <n-button size="small" :disabled="!item.gameImgApp" type="info" @click="replaceIcon('app', item)">
                                                    {{ $t('fill') }}
                                                </n-button>
                                            </template>
                                            {{ $t('use_this') }}
                                        </n-tooltip>
                                    </template>
                                    <Customupload ref="CustomuploadRef" v-model:src="item.gameImgApp" @finish="validate" />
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
