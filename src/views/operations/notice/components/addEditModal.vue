<script lang="ts" setup>
    import { createMerchantAnnouncementConfig, updateMerchantAnnouncementConfig } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { useLangStore } from '@/store';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        detailMode: boolean;
        curItemdetail: any;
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

    const langStore = useLangStore();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增公告'), t('编辑公告')],
    });

    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams(Params, props);

    const rules: FormRules = {
        sort: [
            {
                required: true,
                type: 'number',
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],
        recipientType: [
            {
                required: true,
                type: 'number',
                message: t('请选择发送对象'),
                trigger: ['change'],
            },
        ],
        isEnabled: [
            {
                type: 'number',
                required: true,
                message: t('请选择状态'),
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
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
        params.value.detailsList = langStore.getlanguageLabel.map(item => {
            return {
                languageName: item.languageName,
                languageCode: item.languageCode,
                languageIcon: item.languageIcon,
                title: '',
                content: '',
            };
        });
    };
    const _generateParams = () => {
        generateParams();
        params.value.detailsList = [];
        langStore.getlanguageLabel.forEach(item => {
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
        { value: 0, label: t('全部') },
        { value: 1, label: t('会员') },
        { value: 2, label: t('代理') },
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
    <n-drawer v-model:show="showModal" width="80%">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-grid>
                    <n-form-item-gi :span="6" :label="$t('排序')" path="sort">
                        <n-input-number class="w-50%" v-model:value="params.sort" :min="1" :showButton="false" :disabled="detailMode" />
                        <span class="ml-10 text-#ed1324 text-12">*{{ $t('数值越大越靠前') }}</span>
                    </n-form-item-gi>
                    <n-form-item-gi :span="6" :label="$t('状态')" path="isEnabled">
                        <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :disabled="detailMode">
                            <n-space>
                                <n-radio :value="1" :checked="Boolean(props.curItemdetail.isEnabled)">
                                    {{ $t('上架') }}
                                </n-radio>
                                <n-radio :value="0" :checked="Boolean(props.curItemdetail.isEnabled)">
                                    {{ $t('下架') }}
                                </n-radio>
                            </n-space>
                        </n-radio-group>
                    </n-form-item-gi>
                    <n-form-item-gi :span="8" :label="$t('发送对象')" path="recipientType">
                        <n-select class="w-50%" v-model:value="params.recipientType" :options="recipientType" :disabled="detailMode" />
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
                            :label="$t('标题')"
                            label-placement="top"
                            label-align="left"
                            :required="true"
                            :path="`detailsList[${index}].title`"
                            :rule="{
                                required: true,
                                message: `${$t('请输入标题')}`,
                                trigger: ['input', 'blur'],
                                type: 'string',
                            }">
                            <CustomInput v-model:value="item.title" :placeholder="$t('请输入标题')" :disabled="detailMode" />
                        </n-form-item>
                        <n-form-item
                            :label="$t('内容')"
                            label-placement="top"
                            label-align="left"
                            :required="true"
                            :path="`detailsList[${index}].content`"
                            :rule="{
                                required: true,
                                message: `${$t('请输入内容')}`,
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
