<script lang="ts" setup>
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { useLangStore } from '@/store';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'update:data', val: any): void;
    }
    const langStore = useLangStore();
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const Params: any = {
        awardNames: [],
        awardType: null,
        amount: null,
        freeWinRatio: null,
        superWinRatio: null,
        image: '',
    };

    const { t } = useI18n();

    const { title, modalLoading, showModal, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_prize'), t('edit_prize')],
    });
    const { formRef, validate, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<any>(Params, props);

    const rules: FormRules = {
        freeWinRatio: [
            {
                required: true,
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('please_enter_a_natural'),
                trigger: ['blur', 'input'],
            },
        ],
        superWinRatio: [
            {
                required: true,
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('please_enter_a_natural'),
                trigger: ['blur', 'input'],
            },
        ],
        amount: [
            {
                required: true,
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('please_enter_a_natural'),
                trigger: ['blur', 'input'],
            },
        ],

        awardType: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_select_prize'),
            },
        ],
        image: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('please_upload_an'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('update:data', params.value);
        } finally {
            setModalLoading(false);
        }
    };

    const handleInitParams = () => {
        initParams();
        params.value.awardNames = langStore.getlanguageLabel.map(item => {
            return {
                language: item.languageCode,
                detail: '',
            };
        });
    };

    const handleInit = () => {
        props.curItemdetail.awardType ? handleInitParams() : handleInitParams();
    };
    const prizeType = [
        {
            value: 1,
            label: t('bonus'),
        },
        {
            value: 2,
            label: t('vip_wagering'),
        },
    ];
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-700" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi
                    v-for="(item, index) in params.awardNames"
                    :key="index"
                    :span="20"
                    :label="item.language + ' ' + $t('prize_name')"
                    :required="true"
                    :path="`awardNames[${index}].detail`"
                    :rule="{
                        required: true,
                        message: `${$t('please_enter_the_prize')}`,
                        trigger: ['input', 'blur'],
                        type: 'string',
                    }">
                    <CustomInput v-model:value="item.detail" :placeholder="$t('please_enter_the')" />
                </n-form-item-gi>
            </n-grid>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="20" :label="$t('prize_type')" path="awardType">
                    <n-select class="w-100%" v-model:value="params.awardType" :options="prizeType" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('prize_image')" path="image" :required="true">
                    <Customupload v-model:src="params.image" @finish="validate" />
                    <n-form-item-gi :span="4">
                        <n-space vertical class="text-12 color-#d03030">
                            <div>
                                {{ $t('please_upload_an_image!_supported') }}
                                {{ $t('image_size') }}
                            </div>
                        </n-space>
                    </n-form-item-gi>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="20" :label="$t('amount')" path="amount" :required="true">
                    <n-input-number class="w-100%" v-model:value="params.amount" :showButton="false" min="0" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24">
                <n-form-item-gi :span="20" :label="$t('free_transfer_winning')" path="freeWinRatio">
                    <n-input-number class="w-100%" v-model:value="params.freeWinRatio" :showButton="false" min="0" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24">
                <n-form-item-gi :span="20" :label="$t('super_transfer_winning')" path="superWinRatio" :required="true">
                    <n-input-number class="w-100%" v-model:value="params.superWinRatio" :showButton="false" min="0" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </CustomModal>
</template>
