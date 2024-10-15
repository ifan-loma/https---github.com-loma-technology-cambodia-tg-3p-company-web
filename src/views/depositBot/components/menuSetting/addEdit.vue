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
        groupChatId: null,
    };

    interface Props {
        currItem: any;
        show: boolean;
        lang: number;
        replayCode: string;
        buttonNamesList: any;
        settingType: number;
        groupChatList1: { value: number; label: string; groupType: number; link: string }[];
        groupChatList2: { value: number; label: string; groupType: number; link: string }[];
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
        return [{ value: 2, label: t('链接') }];
    });

    const commandList = ref<any>([]);

    const formRef: Ref<FormInst | null> = ref(null);

    const rules = computed<FormRules>(() => {
        return {
            buttonName: [
                {
                    required: true,
                    type: 'string',
                    trigger: ['blur', 'input'],
                    message: t('按钮名称不能为空'),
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
                            return new Error(t('链接地址不能为空'));
                        } else if (!regex.test(value)) {
                            return new Error(t('链接格式有误，请重新输入'));
                        } else {
                            return true;
                        }
                    },
                },
            ],
        };
    });
    const addButton = (e: MouseEvent) => {
        if (params.value.buttonType == 1) {
            const label = commandList.value.find((item: any) => item.value == params.value.instructionId)?.buttonName;
            const commanValue = commandList.value.find((item: any) => item.value == params.value.instructionId)?.commanValue;
            params.value.buttonValue = commanValue;
            params.value.buttonName = label;
            params.value.groupChatId = null;
        }

        if (
            (!editMode || (editMode && params.value.buttonName !== props.currItem.buttonName)) &&
            props.buttonNamesList.includes(params.value.buttonName)
        ) {
            window.$message?.warning(t('按钮已经存在'));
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
            editMode.value
                ? emit('editConfirm', {
                      ...params.value,
                      ...{
                          id: props.currItem.id,
                          replayCode: props.currItem.replayCode,
                          replayConfigId: props.currItem.replayConfigId,
                          buttonName: params.value.buttonName,
                      },
                  })
                : emit('confirm', { ...params.value, replayCode: props.replayCode, buttonName: params.value.buttonName });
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
            if (props.currItem.buttonType) {
                editMode.value = true;
                if (n.buttonType === 1) {
                    // _getCommandsList(props.lang);
                    params.value.instructionId = n.instructionId;
                }
                params.value.buttonType = n.buttonType;
                params.value.buttonName = n.buttonName;
                params.value.buttonValue = n.buttonValue;
            }
        },
    );

    watch(
        () => props.show,
        n => {
            if (n) {
                if (props.settingType === 2) {
                    params.value.buttonType = 2;
                }
                if (props.settingType === 1) {
                    //_getCommandsList(props.lang);
                }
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
        :title="editMode ? $t('编辑') : $t('新增')"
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
            <n-form-item :label="$t('类型')">
                <n-select :placeholder="$t('请选择类型')" :options="type" v-model:value="params.buttonType" />
            </n-form-item>

            <n-form-item :label="$t('按钮名称')" path="buttonName">
                <n-input :placeholder="$t('请输入按钮名称')" v-model:value="params.buttonName" :allow-input="noSideSpace" />
            </n-form-item>

            <n-form-item :label="$t('链接')" path="buttonValue">
                <n-input :placeholder="$t('链接')" v-model:value="params.buttonValue" @input="v => (params.buttonValue = v.trim())" />
            </n-form-item>

            <div class="flex justify-around">
                <n-button type="success" @click="addButton">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" :size="16" />
                    </template>
                    {{ $t('确认') }}
                </n-button>
                <n-button @click="show = false" type="warning">
                    <template #icon>
                        <TheIcon icon="ion:ios-close-circle-outline" :size="16" />
                    </template>
                    {{ $t('取消') }}
                </n-button>
            </div>
        </n-form>
    </n-modal>
</template>

<style scoped lang="scss"></style>
