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
        title: [t('添加奖品'), t('编辑奖品')],
    });
    const { formRef, validate, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<any>(Params, props);

    const rules: FormRules = {
        freeWinRatio: [
            {
                required: true,
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],
        superWinRatio: [
            {
                required: true,
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],
        amount: [
            {
                required: true,
                pattern: /^[\+]?(([1-9]\d*)|\d)$/,
                message: t('请输入自然数'),
                trigger: ['blur', 'input'],
            },
        ],

        awardType: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('请选择奖品类型'),
            },
        ],
        image: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('请上传图片'),
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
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
                language: item.languageName,
                detail: '',
            };
        });
    };

    const handleInit = () => {
        props.curItemdetail.awardType ? generateParams() : handleInitParams();
    };
    const prizeType = [
        {
            value: 1,
            label: t('奖金'),
        },
        {
            value: 2,
            label: t('VIP流水'),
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
                    :label="item.language + ' ' + $t('奖品名称')"
                    :required="true"
                    :path="`awardNames[${index}].detail`"
                    :rule="{
                        required: true,
                        message: `${$t('请输入奖品名称')}`,
                        trigger: ['input', 'blur'],
                        type: 'string',
                    }">
                    <CustomInput v-model:value="item.detail" :placeholder="$t('请输入标题')" />
                </n-form-item-gi>
            </n-grid>

            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="20" :label="$t('奖品类型')" path="awardType">
                    <n-select class="w-100%" v-model:value="params.awardType" :options="prizeType" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="18" :label="$t('奖品图片')" path="image" :required="true">
                    <Customupload v-model:src="params.image" @finish="validate" />
                    <n-form-item-gi :span="4">
                        <n-space vertical class="text-12 color-#d03030">
                            <div>
                                {{ $t('请上传图片！ 支持png、jpg，图片大小不超过500k') }}
                                {{ $t('图片大小比例为1:1') }}
                            </div>
                        </n-space>
                    </n-form-item-gi>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="20" :label="$t('金额')" path="amount" :required="true">
                    <n-input-number class="w-100%" v-model:value="params.amount" :showButton="false" min="0" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24">
                <n-form-item-gi :span="20" :label="$t('免费转中奖概率权重')" path="freeWinRatio">
                    <n-input-number class="w-100%" v-model:value="params.freeWinRatio" :showButton="false" min="0" />
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24">
                <n-form-item-gi :span="20" :label="$t('超级转中奖概率权重')" path="superWinRatio" :required="true">
                    <n-input-number class="w-100%" v-model:value="params.superWinRatio" :showButton="false" min="0" />
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
    </CustomModal>
</template>
