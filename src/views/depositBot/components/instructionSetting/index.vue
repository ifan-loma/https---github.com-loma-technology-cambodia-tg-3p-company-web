<script lang="ts" setup>
    import { saveCommandGameGroup } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { DataTableColumns, NButton } from 'naive-ui';
    import TheIcon from '~/src/components/custom/TheIcon.vue';
    import addEdit from './addEdit.vue';

    interface Props {
        show: boolean;
        commandData: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const currItem = ref<Object>({});
    const { t } = useI18n();

    const PARAMS: any = {
        DEPOSIT_DESCRIBE: '',
        DEPOSIT_SUCCESS: '',
        WITH_DRAW: '',
        WITH_DRAW_SUCCESS: '',
        WITH_DRAW_ERROR: '',
    };

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params } = useParams(PARAMS, props);

    const formSections = ref([
        { replayContent: '', replayButtonCoList: [], replayCode: 'DEPOSIT_DESCRIBE', showButton: true },
        { replayContent: '', replayButtonCoList: [], replayCode: 'DEPOSIT_SUCCESS', showButton: true },
        { replayContent: '', replayButtonCoList: [], replayCode: 'WITH_DRAW', showButton: true },
        { replayContent: '', replayButtonCoList: [], replayCode: 'WITH_DRAW_SUCCESS', showButton: true },
        { replayContent: '', replayButtonCoList: [], replayCode: 'WITH_DRAW_ERROR', showButton: true },
    ]);

    const replayCode = ref('');

    const showAddEdit = ref(false);
    const groupChatList1 = ref<{ value: number; label: string; groupType: number; link: string }[]>([]);
    const groupChatList2 = ref<{ value: number; label: string; groupType: number; link: string }[]>([]);

    const BUTTON_TYPE: { [key: number]: string } = {
        1: t('instruction'),
        2: t('link'),
        3: t('Game_group'),
        4: t('Up_and_down_grouping'),
    };

    const title: any = {
        DEPOSIT_DESCRIBE: t('Society_Robot_Reply'),
        DEPOSIT_SUCCESS: t('Confirmation_reply'),
        WITH_DRAW: t('Divide_the_robot_reply'),
        WITH_DRAW_SUCCESS: t('Submit_confirmation_reply'),
        WITH_DRAW_ERROR: t('Reply_to_failed_download'),
    };

    const buttonNamesList = ref([]);

    const setButtonList = (data: any) => {
        const names = data.map((item: any) => item.buttonName).filter((id: any) => id !== null && id !== undefined);
        buttonNamesList.value = cloneDeep(names);
    };

    const addHandle = (row: any) => {
        showAddEdit.value = true;
        replayCode.value = row.replayCode;
        setButtonList(row.replayButtonCoList);
    };
    const buttonColumns: DataTableColumns<any> = [
        {
            title: t('Button_name'),
            key: 'buttonName',
            width: '150',
            align: 'center',
        },
        {
            title: t('type'),
            key: 'buttonType',
            width: '100',
            align: 'center',
            render(rowData) {
                return h('span', BUTTON_TYPE[rowData.buttonType]);
            },
        },
        {
            title: t('instruction'),
            key: 'buttonValue',
            width: '100',
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'operate',
            width: '150',
            align: 'center',
            render(rowData, rowIndex) {
                return h(
                    'div',
                    {
                        style: {
                            display: 'flex',
                            justifyContent: 'space-around',
                        },
                    },
                    [
                        h(
                            NButton,
                            {
                                type: 'primary',
                                size: 'small',
                                quaternary: true,
                                onClick() {
                                    const data = cloneDeep(
                                        formSections.value.find(item => item.replayCode === rowData.replayCode)?.replayButtonCoList,
                                    );
                                    setButtonList(data);
                                    showAddEdit.value = true;
                                    currItem.value = cloneDeep(rowData);
                                },
                            },
                            {
                                default: () => [h(TheIcon, { icon: 'tabler:edit' }), t('edit')],
                            },
                        ),
                        h(
                            NButton,
                            {
                                type: 'error',
                                size: 'small',
                                quaternary: true,
                                onClick() {
                                    formSections.value.forEach(item => {
                                        if (item.replayCode == rowData.replayCode) {
                                            item.replayButtonCoList.splice(rowIndex, 1)[0];
                                        }
                                    });
                                },
                            },
                            {
                                default: () => [h(TheIcon, { icon: 'fluent:delete-24-regular' }), t('delete')],
                            },
                        ),
                    ],
                );
            },
        },
    ];
    const confirm = value => {
        formSections.value.forEach(item => {
            if (item.replayCode == replayCode.value) {
                if (item.replayButtonCoList.length < 4) item.replayButtonCoList.push(value as never);
                else window.$message?.warning(t('Only_four_buttons_can_be_added_at_most'));
            }
        });
    };
    const editConfirm = value => {
        formSections.value.forEach(item => {
            if (item.replayCode == value.replayCode) {
                item.replayButtonCoList.forEach((i: any) => {
                    if (i.id == value.id) {
                        i.buttonName = value.buttonName;
                        i.buttonValue = value.buttonValue;
                        i.buttonType = value.buttonType;
                        i.groupChatId = value.groupChatId;
                        if (i.buttonType === 1) {
                            i.instructionId = value.buttonType;
                        } else {
                            i.instructionId = '';
                        }
                    }
                });
            }
        });
    };
    const resetFormSections = () => {
        formSections.value.forEach(section => {
            section.replayContent = '';
            section.replayButtonCoList = [];
        });
    };

    const submitForm = async () => {
        setModalLoading(true);
        try {
            const data = {
                botReplayType: 'M2',
                replayConfigCoList: formSections.value.map((item: any) => {
                    return {
                        replayContent: params.value[item.replayCode],
                        replayButtonCoList: [...item.replayButtonCoList],
                        replayCode: item.replayCode,
                        buttonName: item.buttonName,
                    };
                }),
            };
            await saveCommandGameGroup({ params: data });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            resetFormSections();
        } finally {
            setModalLoading(false);
        }
    };

    const init = async () => {
        formSections.value.forEach(i => {
            const matchingInstruction = props.commandData.replayConfigCoList?.find((item: any) => item.replayCode == i.replayCode);
            if (matchingInstruction) {
                i.replayContent = matchingInstruction.replayContent;
                i.replayButtonCoList = matchingInstruction.replayButtonCoList;
                params.value[i.replayCode] = matchingInstruction.replayContent;
            } else {
                i.replayContent = '';
                i.replayButtonCoList = [];
                params.value[i.replayCode] = '';
            }
        });
    };

    watch(
        () => showModal.value,
        o => {
            if (o) {
                init();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="1200" :mask-closable="false">
        <n-drawer-content :title="$t('Robot_response_configuration')" closable>
            <n-scrollbar>
                <div class="pr-30px">
                    <CustomForm ref="formRef" :model="params" @handle="submitForm">
                        <div v-for="(section, index) in formSections" :key="index">
                            <n-space class="mb-20">
                                <div class="font-bold text-16">{{ $t(title[section.replayCode]) }}</div>
                            </n-space>
                            <n-row>
                                <n-col :span="10" class="!pl-30">
                                    <n-form-item
                                        :label="t('System_text')"
                                        :path="section.replayCode"
                                        :rule="{
                                            required: true,
                                            trigger: ['input', 'blur'],
                                            message: t('Please_enter_the_system_text'),
                                        }">
                                        <CustomInput v-model:value="params[section.replayCode]" type="textarea" :rows="6" />
                                    </n-form-item>
                                </n-col>
                                <n-col v-if="section.showButton" :span="14" class="!pl-50">
                                    <n-form-item label-placement="left" label-align="left">
                                        <div flex-1>
                                            <n-button type="primary" size="small" @click="addHandle(section)">
                                                <template #icon>
                                                    <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                                                </template>
                                                {{ $t('add') }}
                                            </n-button>
                                            <n-data-table
                                                class="mt-20"
                                                size="small"
                                                striped
                                                :single-line="false"
                                                :columns="buttonColumns"
                                                :data="section.replayButtonCoList"
                                                :remote="true">
                                                <template #empty>
                                                    <n-empty :description="$t('no_data_available')" />
                                                </template>
                                            </n-data-table>
                                        </div>
                                    </n-form-item>
                                </n-col>
                            </n-row>
                            <n-divider v-if="index < formSections.length - 1" dashed></n-divider>
                        </div>
                    </CustomForm>
                </div>
            </n-scrollbar>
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
    <addEdit
        v-model:show="showAddEdit"
        @confirm="confirm"
        :buttonNamesList="buttonNamesList"
        :replayCode="replayCode"
        :currItem="currItem"
        :settingType="1"
        :groupChatList1="groupChatList1"
        :groupChatList2="groupChatList2"
        @editConfirm="editConfirm" />
</template>
