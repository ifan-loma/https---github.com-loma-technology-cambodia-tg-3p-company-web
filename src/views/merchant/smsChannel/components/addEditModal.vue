<script lang="ts" setup>
    import { postaddSmsChannel, postupdateSmsChannel } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { type FormRules } from 'naive-ui';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.smsChannelListRes>;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const configs = ref<Request_API.Config[]>([]);

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();

    const PARAMS = {
        id: null,
        name: '',
        description: '',
        encodingCode: '',
        status: 1,
        configs: [],
    };

    const STATUS_OPTION = [
        {
            label: t('启用'),
            value: 1,
        },
        {
            label: t('禁用'),
            value: 0,
        },
    ];
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('短信渠道新增'), t('短信渠道修改')],
    });

    const { formRef, submit } = useCustomForm();
    const { params, generateParams, initParams } = useParams<Request_API.saveSMSChannelParams>(PARAMS, props);

    const rules: FormRules = {
        merchantId: [{ required: !isEdit.value ? true : false, message: t('商户名不能为空'), trigger: ['blur', 'change'], type: 'number' }],
        name: [{ required: true, message: t('不能为空'), trigger: ['blur', 'change'] }],
        encodingCode: [{ required: true, message: t('不能为空'), trigger: ['blur', 'change'] }],
        // description: [{ required: true, message: t('备注信息不能为空'), trigger: ['blur', 'change'] }],
    };
    function hasDuplicates(array, key) {
        const values = array.map(item => item[key]);
        return new Set(values).size !== values.length;
    }

    const postData = async () => {
        setModalLoading(true);
        params.value.configs = cloneDeep(configs.value);
        const { configs: copiedConfigs } = params.value;
        if (!copiedConfigs.length) {
            window.$message?.error(t('请输入参数名称'));
            setModalLoading(false);
            return;
        }
        if (hasDuplicates(copiedConfigs, 'paramName')) {
            window.$message?.error(t('请删除重复的值'));
            setModalLoading(false);
            return;
        }
        if (copiedConfigs[copiedConfigs.length - 1]['paramName'] === '') {
            window.$message?.error(t('请输入参数名称'));
            setModalLoading(false);
            return;
        }

        try {
            const { message } = isEdit.value
                ? await postupdateSmsChannel({ params: params.value })
                : await postaddSmsChannel({ params: params.value });
            window.$notification?.success({ title: t(message), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        generateParams();
        params.value.status = props.curItemdetail.status ? 1 : 0;
        configs.value = cloneDeep(props.curItemdetail.configs) as Request_API.Config[];
    };

    const handleInit = () => {
        if (props.curItemdetail.id) {
            handleParams();
        } else {
            initParams();
            configs.value = [];
        }
    };

    const handleCreate = () => {
        if (configs.value.length) {
            const lastItem = configs.value[configs.value.length - 1];
            if (lastItem['paramName'] != '') {
                configs.value.push({
                    paramName: '',
                    isRequire: true,
                });
            } else {
                window.$message?.error(t('请输入参数名称'));
            }
        } else {
            configs.value.push({
                paramName: '',
                isRequire: true,
            });
        }
    };
    const handleDelete = index => {
        configs.value.splice(index, 1);
    };
</script>

<template>
    <CustomModal v-model:show="showModal" class="w-600" :title="title" :loading="modalLoading" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-form-item :label="$t('短信渠道')" path="name">
                <CustomInput v-model:value="params.name" :placeholder="$t('请输入')" />
            </n-form-item>
            <n-form-item :label="$t('code编码')" path="encodingCode">
                <CustomInput v-model:value="params.encodingCode" :placeholder="$t('请输入')" :disabled="isEdit ? true : false" />
            </n-form-item>
            <n-form-item :label="$t('状态')" :required="true">
                <n-radio-group v-model:value="params.status">
                    <n-space>
                        <n-radio v-for="(option, index) in STATUS_OPTION" :key="index" :value="option.value">
                            {{ option.label }}
                        </n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('新增配置')">
                <n-button type="info" @click="handleCreate">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('新增') }}
                </n-button>
            </n-form-item>
            <n-form-item :label="$t('配置')" :required="true" path="currency" v-show="configs.length">
                <n-card size="small">
                    <n-scrollbar class="h-120">
                        <div v-for="(item, index) in configs" :key="index" class="f-c-c gap-6 mb-10">
                            <CustomInput
                                v-model:value="item.paramName"
                                :placeholder="$t('请输入')"
                                :status="item.paramName ? 'success' : 'error'"
                                class="flex w-50%" />
                            <n-radio-group v-model:value="item.isRequire" class="flex">
                                <n-radio v-for="(_, index) in 2" :key="index" :value="index ? true : false" :default-value="item.isRequire">
                                    {{ index ? $t('真') : $t('假') }}
                                </n-radio>
                            </n-radio-group>
                            <IconButton
                                @click="handleDelete(index)"
                                :text="$t('删除')"
                                icon="ant-design:delete-outlined"
                                type="error"
                                class="mr-10" />
                        </div>
                    </n-scrollbar>
                </n-card>
            </n-form-item>
            <n-form-item :label="$t('备注信息')" path="description">
                <CustomInput
                    type="textarea"
                    v-model:value="params.description"
                    :default-value="params.description"
                    :maxlength="100"
                    :placeholder="$t('100字以内')"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }"
                    show-count />
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
