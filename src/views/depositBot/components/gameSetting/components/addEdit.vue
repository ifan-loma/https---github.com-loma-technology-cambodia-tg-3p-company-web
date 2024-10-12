<script setup lang="ts">
    import { FormInst, FormItemRule, FormRules } from 'naive-ui';

    // import { getCommandsList } from '@/api';

    import { useLoading } from '@/hooks';

    import { cloneDeep } from 'lodash-es';

    const { t } = useI18n();

    const { loading, startLoading, endLoading } = useLoading();

    interface Props {
        currItem: any;
        show: boolean;
        lang: number;
        buttonNamesList: any;
        groupChatList1: { value: number; label: string; groupType: number; link: string }[];
        groupChatList2: { value: number; label: string; groupType: number; link: string }[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getList'): void;
        (e: 'confirm', value: Request_API.GameFlowInsConfigCos): void;
        (e: 'editConfirm', value: Request_API.GameFlowInsConfigCos): void;
    }
    const INITIAL_PARAMS: Request_API.GameFlowInsConfigCos = {
        buttonName: '',
        buttonType: 1,
        buttonValue: '',
        instructionId: null,
        groupChatId: null,
    };

    const params = ref(cloneDeep(INITIAL_PARAMS));

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const editMode = ref(false);

    const commandConfigLabels: any = {
        1: '最近注单',
        2: '领取洗码',
        // 3: '取消注单',
        4: '查询流水',
        5: '查询余额',
        6: '资金记录',
    };

    const commandList = ref<any>([]);

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    const buttonType = [
        { value: 1, label: t('指令') },
        { value: 2, label: t('链接') },
        { value: 3, label: t('游戏群') },
        { value: 4, label: t('上下分群') },
    ];

    const formRef: Ref<FormInst | null> = ref(null);

    const rules = computed<FormRules>(() => {
        return {
            buttonName: [
                {
                    required: [2, 3, 4].includes(params.value.buttonType),
                    type: 'string',
                    trigger: ['blur', 'input'],
                    message: t('按钮名称不能为空'),
                },
            ],
            instructionId: [
                {
                    required: params.value.buttonType === 1,
                    type: 'number',
                    trigger: ['blur', 'change'],
                    message: t('请选择指令'),
                },
            ],
            groupChatId: [
                {
                    required: [3, 4].includes(params.value.buttonType),
                    type: 'number',
                    trigger: ['blur', 'change'],
                    message: t('请选择群聊'),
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
            const item = commandList.value.find((item: any) => item.value == params.value.instructionId);
            const buttonName = item?.buttonName;
            const commanValue = item?.commanValue;
            if (!item) return;
            params.value.buttonValue = commanValue;
            params.value.buttonName = buttonName;
            params.value.groupChatId = null;
        }
        if ([3, 4].includes(params.value.buttonType)) {
            const item =
                params.value.buttonType === 3
                    ? props.groupChatList1.find(item => item.value == params.value.groupChatId)
                    : props.groupChatList2.find(item => item.value == params.value.groupChatId);
            const commanValue = item?.link;
            if (!item) return;
            params.value.buttonValue = commanValue ?? '';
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
            }
        });
    };

    const _postData = async () => {
        startLoading();
        try {
            editMode.value ? emit('editConfirm', params.value) : emit('confirm', params.value);

            params.value = cloneDeep(INITIAL_PARAMS);
            endLoading();
        } catch (error) {
            endLoading();
        }
        show.value = false;
    };
    const _getCommandsList = async () => {
        startLoading();
        try {
            const { datas } = await getCommandsList(props.lang)();
            commandList.value = datas
                .map((item: any) => {
                    return {
                        value: item.instructionsId,
                        commanValue: item.instructionsName,
                        label: commandConfigLabels[item.instructionsId],
                        buttonName: item.buttonName,
                    };
                })
                .filter((item: any) => item.label);
            endLoading();
        } catch (error) {
            endLoading();
        }
    };

    watch(
        () => props.currItem,
        n => {
            if (props.currItem.buttonType) {
                editMode.value = true;
                if (n.buttonType === 1) {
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
                _getCommandsList();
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
    const changeType = () => {
        params.value.buttonName = '';
        params.value.buttonValue = '';
        params.value.groupChatId = null;
        params.value.instructionId = null;
    };
</script>

<template>
    <n-spin :show="loading">
        <n-modal
            v-model:show="show"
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
                require-mark-placement="right-hanging"
                ref="formRef"
                :rules="rules"
                :model="params"
                :key="params.buttonType">
                <n-form-item :label="$t('类型')">
                    <CustomSelect
                        :placeholder="$t('请选择类型')"
                        :options="buttonType"
                        v-model:value="params.buttonType"
                        @update:value="changeType" />
                </n-form-item>
                <template v-if="[2, 3, 4].includes(params.buttonType)">
                    <n-form-item :label="$t('按钮名称')" path="buttonName">
                        <n-input :placeholder="$t('请输入按钮名称')" v-model:value="params.buttonName" :allow-input="noSideSpace" />
                    </n-form-item>
                </template>
                <template v-if="params.buttonType === 1">
                    <n-form-item :label="$t('指令')" path="instructionId">
                        <CustomSelect :placeholder="$t('请选择类型')" :options="commandList" v-model:value="params.instructionId" />
                    </n-form-item>
                </template>
                <template v-if="params.buttonType === 2">
                    <n-form-item :label="$t('链接')" path="buttonValue">
                        <n-input :placeholder="$t('链接')" v-model:value="params.buttonValue" @input="v => (params.buttonValue = v.trim())" />
                    </n-form-item>
                </template>
                <template v-if="params.buttonType === 3 || params.buttonType === 4">
                    <n-form-item :label="$t('群聊')" path="groupChatId">
                        <CustomSelect
                            :placeholder="$t('请选择类型')"
                            :options="params.buttonType === 3 ? groupChatList1 : groupChatList2"
                            v-model:value="params.groupChatId" />
                    </n-form-item>
                </template>
                <div class="flex justify-around">
                    <n-button class="mr-10" type="success" @click="addButton">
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
    </n-spin>
</template>

<style scoped lang="scss"></style>
