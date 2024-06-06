<script lang="ts" setup>
    import { type FormRules } from 'naive-ui';
    import { useParams, useCustomForm, useCustomModal } from '@/hooks';
    import { useLangStore } from '@/store';
    import { createMerchantAnnouncementConfig, updateMerchantAnnouncementConfig } from '@/api';

    interface Props {
        show: boolean;
        detailMode: boolean;
        curItemdetail: Partial<Request_API.merchantAnnouncementConfigRes>;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const Params: Partial<Request_API.merchantAnnouncementConfigSaveParams> = {
        recipientType: 0,
        detailsList: [] as Request_API.DetailsItem[],
        isEnabled: 1,
        sort: 1,
        id: null,
    };

    const { t } = useI18n();

    const langStore = useLangStore();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增公告'), t('编辑公告')],
    });
    const { formRef, submit, validate } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Partial<Request_API.merchantAnnouncementConfigSaveParams>>(Params, props);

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
                languageCode: item.languageCode,
                messageTitle: '',
                messageContent: '',
            };
        });
    };
    const _generateParams = () => {
        generateParams();
        if (params.value.detailsList) {
            params.value.detailsList = langStore.getlanguageLabel.map(item => {
                const curItemDetail =
                    params.value.detailsList && params.value.detailsList.find(cuurItem => cuurItem.languageCode === item.languageCode);

                if (curItemDetail) {
                    return {
                        languageCode: item.languageCode,
                        messageTitle: curItemDetail.messageTitle,
                        messageContent: curItemDetail.messageContent,
                    };
                } else {
                    return {
                        languageCode: item.languageCode,
                        messageTitle: '',
                        messageContent: '',
                    };
                }
            });
        }
    };

    const handleInit = () => {
        props.curItemdetail.id ? _generateParams() : handleInitParams();
    };

    const recipientType = [
        { value: 0, label: t('全部') },
        { value: 1, label: t('会员') },
        { value: 2, label: t('代理') },
    ];
</script>
<template>
    <CustomModal
        v-model:show="showModal"
        class="w-800"
        :title="title"
        :loading="modalLoading"
        :handleInit="handleInit"
        @submit="submit"
        :hidenfooter="detailMode">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <template v-for="(item, index) in params.detailsList" :key="index">
                <n-form-item
                    :label="item.languageCode + ' ' + $t('标题')"
                    :required="true"
                    :path="`detailsList[${index}].messageTitle`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入标题')}`,
                        trigger: ['input', 'blur'],
                        type: 'string',
                    }">
                    <CustomInput v-model:value="item.messageTitle" :placeholder="$t('请输入标题')" :disabled="detailMode" />
                </n-form-item>
                <n-form-item
                    :label="item.languageCode + ' ' + $t('内容')"
                    :required="true"
                    :path="`detailsList[${index}].messageContent`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入内容')}`,
                    }">
                    <CustomEditor v-model:value="item.messageContent" :height="200" :disabled="detailMode" @blur="validate" @change="validate" />
                </n-form-item>
            </template>
            <n-form-item :label="$t('发送对象类型')" path="recipientType">
                <n-select class="w-50%" v-model:value="params.recipientType" :options="recipientType" :disabled="detailMode" />
            </n-form-item>
            <n-form-item :label="$t('排序')" path="sort">
                <n-input-number class="w-50%" v-model:value="params.sort" :min="1" :showButton="false" :disabled="detailMode" />
                <span class="ml-20">{{ $t('(数值越大越靠前)') }}</span>
            </n-form-item>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.isEnabled" name="isEnabled" :required="true" path="isEnabled" :disabled="detailMode">
                    <n-space>
                        <n-radio :value="1" :checked="props.curItemdetail.id && props.curItemdetail.status">
                            {{ $t('上架') }}
                        </n-radio>
                        <n-radio :value="0" :checked="props.curItemdetail.id && props.curItemdetail.status">
                            {{ $t('下架') }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
