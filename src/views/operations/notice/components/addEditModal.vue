<script lang="ts" setup>
    import { createMerchantAnnouncementConfig, updateMerchantAnnouncementConfig } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        detailMode: boolean;
        curItemdetail: any;
        languageList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const Params = {
        recipientType: 0,
        detailsList: [] as any,
        isEnabled: 1,
        sort: 1,
        id: null,
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_announcement'), t('edit_announcement')],
    });

    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams(Params, props);

    const rules: FormRules = {
        sort: [
            {
                required: true,
                type: 'number',
                message: t('please_enter_a_natural'),
                trigger: ['blur', 'input'],
            },
        ],
        recipientType: [
            {
                required: true,
                type: 'number',
                message: t('please_select_the_recipient'),
                trigger: ['change'],
            },
        ],
        isEnabled: [
            {
                type: 'number',
                required: true,
                message: t('please_select_the'),
                trigger: ['change'],
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            if (isEdit.value) {
                await updateMerchantAnnouncementConfig({ params: params.value });
            } else {
                await createMerchantAnnouncementConfig({ params: params.value });
            }
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
        props.languageList.forEach((item: any) => {
            params.value.detailsList.push({
                languageName: item.languageName,
                languageCode: item.languageCode,
                languageIcon: item.languageIcon,
                title: '',
                content: '',
            });
        });
    };
    const _generateParams = () => {
        generateParams();
        params.value.detailsList = [];
        props.languageList.forEach((item: any) => {
            if (item.languageCode === props.curItemdetail.languageCode) {
                params.value.detailsList.push({
                    id: props.curItemdetail.id as number,
                    languageName: item.languageName,
                    languageCode: item.languageCode,
                    languageIcon: item.languageIcon,
                    title: props.curItemdetail.title as string,
                    content: props.curItemdetail.content as string,
                });
            }
        });
    };

    const handleInit = () => {
        props.curItemdetail.id ? _generateParams() : handleInitParams();
    };

    const recipientType = [
        { value: 0, label: t('all') },
        { value: 1, label: t('member') },
        { value: 2, label: t('agent') },
    ];

    const readonly = ref(false);
    const getEditorData = (val: string, index: number) => {
        params.value.detailsList[index].content = val;
    };

    watch(
        () => showModal.value,
        n => {
            if (n) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="1000" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-grid :cols="3">
                    <n-form-item-gi :label="$t('sort')" path="sort">
                        <n-input-number class="w-120" v-model:value="params.sort" :min="1" :disabled="detailMode" />
                        <span class="ml-10 text-#ed1324 text-12">*{{ $t('the_larger') }}</span>
                    </n-form-item-gi>
                    <n-form-item-gi :label="$t('status')" path="isEnabled">
                        <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :disabled="detailMode">
                            <n-space>
                                <n-radio :value="1" :checked="Boolean(props.curItemdetail.isEnabled)">
                                    {{ $t('publish') }}
                                </n-radio>
                                <n-radio :value="0" :checked="Boolean(props.curItemdetail.isEnabled)">
                                    {{ $t('off_the') }}
                                </n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-form-item-gi>
                    <n-form-item-gi :label="$t('recipient')" path="recipientType">
                        <n-select class="w-140" v-model:value="params.recipientType" :options="recipientType" :disabled="detailMode" />
                    </n-form-item-gi>
                </n-grid>

                <template v-for="(item, index) in params.detailsList" :key="index">
                    <n-card class="mb-15">
                        <template #header>
                            <div class="flex items-center my-15">
                                <n-avatar :src="item.languageIcon" size="small" round />
                                <span class="ml-8 font-700">{{ item.languageName }}</span>
                            </div>
                        </template>
                        <n-form-item
                            :label="$t('title')"
                            label-placement="top"
                            label-align="left"
                            :required="['zh-CN', 'en-US'].includes(item.languageCode) ? true : false"
                            :path="`detailsList[${index}].title`"
                            :rule="{
                                required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                message: `${$t('please_enter_the')}`,
                                trigger: ['input', 'blur'],
                                type: 'string',
                            }">
                            <CustomInput v-model:value="item.title" :placeholder="$t('please_enter_the')" :disabled="detailMode" />
                        </n-form-item>
                        <n-form-item
                            :label="$t('content')"
                            label-placement="top"
                            label-align="left"
                            :required="['zh-CN', 'en-US'].includes(item.languageCode) ? true : false"
                            :path="`detailsList[${index}].content`"
                            :rule="{
                                required: ['zh-CN', 'en-US'].includes(item.languageCode) ? true : false,
                                message: `${$t('please_enter_content')}`,
                            }">
                            <CustomEditor :richData="item.content" @getData="value => getEditorData(value, index)" :readonly="readonly" />
                        </n-form-item>
                    </n-card>
                </template>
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

<style lang="scss" scoped>
    :deep(.w-e-full-screen-container) {
        z-index: 9999 !important;
    }
</style>
