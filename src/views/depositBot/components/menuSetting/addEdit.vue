<script setup lang="ts">
    import { FormInst, FormItemRule, FormRules } from 'naive-ui';

    import { useLoading } from '@/hooks';

    import { cloneDeep } from 'lodash-es';

    const { t } = useI18n();

    const { loading, setLoading } = useLoading();
    const INITIAL_PARAMS = {
        buttonName: '',
        buttonType: 2,
        buttonValue: '',
        instructionId: null,
    };

    interface Props {
        currItem?: any;
        show: boolean;
        buttonList: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getList'): void;
        (e: 'confirm', value: any): void;
        (e: 'editConfirm', value: any): void;
    }

    const params = ref(cloneDeep(INITIAL_PARAMS));

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const editMode = ref(false);

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    const type = computed(() => {
        return [{ value: 2, label: t('link') }];
    });

    const formRef: Ref<FormInst | null> = ref(null);

    const rules = computed<FormRules>(() => {
        return {
            buttonName: [
                {
                    required: true,
                    type: 'string',
                    trigger: ['blur', 'input'],
                    message: t('The_button_name_cannot_be_empty'),
                },
            ],

            buttonValue: [
                {
                    required: params.value.buttonType === 2,
                    trigger: ['blur', 'input'],
                    validator(rule: FormItemRule, value: string) {
                        const regex =
                            /^(https?:\/\/)?((([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,6})|localhost|(\d{1,3}\.){3}\d{1,3}|(\[[0-9a-fA-F:]{1,39}\]))(:\d{1,5})?(\/[^\s]*)?$/;
                        if (!value) {
                            return new Error(t('The_link_address_cannot_be_empty'));
                        } else if (!regex.test(value)) {
                            return new Error(t('The_link_format_is_wrong_please_re_enter'));
                        } else {
                            return true;
                        }
                    },
                },
            ],
        };
    });
    const addButton = (e: MouseEvent) => {
        if (
            (!editMode || (editMode && params.value.buttonName !== props.currItem?.buttonName)) &&
            props.buttonList.map(item => item.buttonName).includes(params.value.buttonName)
        ) {
            window.$message?.warning(t('The_button_already_exists'));
            return;
        }

        e.preventDefault();
        formRef.value?.validate(async errors => {
            if (!errors) {
                _postData();
            } else {
                console.log('Form is invalid', errors);
            }
        });
    };
    const _postData = async () => {
        setLoading(true);
        try {
            emit('confirm', { ...params.value });
            show.value = false;
            params.value = cloneDeep(INITIAL_PARAMS);
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };
    watch(
        () => props.currItem,
        n => {
            if (n?.id) {
                editMode.value = true;
                params.value = cloneDeep(n);
            }
        },
    );

    const close = () => {
        editMode.value = false;
        params.value = cloneDeep(INITIAL_PARAMS);
        formRef.value?.restoreValidation();
        show.value = false;
    };

    const noSideSpace = (value: string) => {
        return !/ /.test(value);
    };
</script>

<template>
    <n-modal
        v-model:show="show"
        :mask-closable="false"
        class="w-400"
        preset="card"
        :title="editMode ? $t('edit') : $t('add')"
        :bordered="false"
        size="large"
        :on-after-leave="close">
        <n-form
            label-width="auto"
            label-placement="left"
            label-align="right"
            size="medium"
            ref="formRef"
            :rules="rules"
            :model="params"
            :key="params.buttonType">
            <n-form-item :label="$t('type')">
                <n-select :placeholder="$t('Please_select_the_type')" :options="type" v-model:value="params.buttonType" />
            </n-form-item>

            <n-form-item :label="$t('Button_name')" path="buttonName">
                <n-input :placeholder="$t('Please_enter_the_button_name')" v-model:value="params.buttonName" :allow-input="noSideSpace" />
            </n-form-item>

            <n-form-item :label="$t('link')" path="buttonValue">
                <n-input :placeholder="$t('link')" v-model:value="params.buttonValue" @input="v => (params.buttonValue = v.trim())" />
            </n-form-item>

            <div class="flex justify-around">
                <n-button type="success" @click="addButton" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" :size="16" />
                    </template>
                    {{ $t('confirm') }}
                </n-button>
                <n-button @click="show = false" type="warning">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" :size="16" />
                    </template>
                    {{ $t('cancel') }}
                </n-button>
            </div>
        </n-form>
    </n-modal>
</template>
