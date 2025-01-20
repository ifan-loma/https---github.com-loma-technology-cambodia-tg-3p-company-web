<script lang="ts" setup>
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';
    const { t } = useI18n();

    interface Props {
        show: boolean;
        curItemdetail: any;
        languageList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
        (e: 'update:data', val: any): void;
    }
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const Params: any = {
        id: null,
        awardNames: [],
        awardType: 1,
        amount: null,
        freeWinRatio: null,
        superWinRatio: null,
        image: '',
    };

    const title = ref('');
    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params } = useParams<any>(Params, props);

    const rules: FormRules = {
        freeWinRatio: [
            {
                type: 'number',
                required: true,
                message: t('The_probability_weight_of_the_winning_prize_for_free_cannot_be_empty'),
                trigger: ['blur', 'input'],
            },
        ],
        superWinRatio: [
            {
                type: 'number',
                required: true,
                message: t('The_probability_of_the_super_to_win_prize_cannot_be_empty'),
                trigger: ['blur', 'input'],
            },
        ],
        amount: [
            {
                type: 'number',
                required: true,
                message: t('amount_cannot_empty'),
                trigger: ['blur', 'input'],
            },
        ],

        awardType: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('The_type_of_prizes_cannot_be_empty'),
            },
        ],
        image: [
            {
                required: true,
                trigger: ['change'],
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

    const handleInit = () => {
        if (props.curItemdetail?.id) {
            title.value = t('edit_prize');
            params.value.awardNames = [];
            props.languageList.forEach((item: any) => {
                params.value.awardNames.push({
                    languageName: item.languageName,
                    language: item.languageCode,
                    languageIcon: item.languageIcon,
                    detail: props.curItemdetail.awardNames.find((v: any) => item.languageCode === v.language)?.detail,
                });
            });
            params.value.awardType = props.curItemdetail.awardType;
            params.value.amount = props.curItemdetail.amount;
            params.value.freeWinRatio = props.curItemdetail.freeWinRatio;
            params.value.superWinRatio = props.curItemdetail.superWinRatio;
            params.value.image = props.curItemdetail.image;
            params.value.id = props.curItemdetail.id;
        } else {
            title.value = t('add_prize');
            params.value.awardNames = [];
            props.languageList.forEach((item: any) => {
                params.value.awardNames.push({
                    languageName: item.languageName,
                    language: item.languageCode,
                    languageIcon: item.languageIcon,
                    detail: '',
                });
            });
            params.value.id = null;
            params.value.awardType = undefined;
            params.value.amount = undefined;
            params.value.freeWinRatio = undefined;
            params.value.superWinRatio = undefined;
            params.value.image = '';
        }
    };
    const prizeType = [
        {
            value: 1,
            label: t('bonus'),
        },
        // {
        //     value: 2,
        //     label: t('vip_wagering'),
        // },
    ];

    watch(
        () => props.show,
        o => {
            if (o) handleInit();
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="750" :mask-closable="false">
        <n-drawer-content :title="title" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                <n-card :title="$t('prize_name')" class="mb-25">
                    <n-grid :cols="2" x-gap="24">
                        <n-form-item-gi
                            v-for="(item, index) in params.awardNames"
                            label-placement="top"
                            label-align="left"
                            :key="index"
                            :label="item.languageName"
                            :path="`awardNames[${index}].detail`"
                            :rule="{
                                required: ['zh-CN', 'en-US'].includes(item.language) ? true : false,
                                message: `${$t('please_enter_the_prize')}`,
                                trigger: ['input', 'blur'],
                            }">
                            <CustomInput v-model:value="item.detail" :placeholder="$t('please_enter_the')" />
                        </n-form-item-gi>
                    </n-grid>
                </n-card>

                <n-form-item :label="$t('prize_image')" path="image" label-placement="top" label-align="left">
                    <div class="flex items-center w-100%">
                        <Customupload v-model:src="params.image" />
                        <div class="text-12 color-#d03030 flex-col w-100%">
                            <div>{{ $t('please_upload_an_image!_supported') }}</div>
                            <div>{{ $t('image_size') }}</div>
                        </div>
                    </div>
                </n-form-item>

                <n-grid :cols="2" x-gap="25">
                    <n-form-item-gi :label="$t('prize_type')" path="awardType" label-placement="top" label-align="left">
                        <n-select class="w-100%" v-model:value="params.awardType" :options="prizeType" />
                    </n-form-item-gi>
                    <n-form-item-gi :label="$t('amount')" path="amount" :required="true" label-placement="top" label-align="left">
                        <n-input-number class="w-100%" v-model:value="params.amount" :showButton="false" min="0.1" />
                    </n-form-item-gi>
                </n-grid>
                <n-form-item :label="$t('free_transfer_winning')" path="freeWinRatio" label-placement="top" label-align="left">
                    <n-input-number class="w-100%" v-model:value="params.freeWinRatio" :showButton="false" min="0" />
                </n-form-item>
                <n-form-item :label="$t('super_transfer_winning')" path="superWinRatio" label-placement="top" label-align="left">
                    <n-input-number class="w-100%" v-model:value="params.superWinRatio" :showButton="false" min="0" />
                </n-form-item>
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
