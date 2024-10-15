<script lang="ts" setup>
    import { saveCommandGameGroup,getInstructionList } from '@/api';
    import { useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import {   NButton, DataTableColumns,  } from 'naive-ui';
    import TheIcon from '~/src/components/custom/TheIcon.vue';
    import addEdit from './addEdit.vue';
    import preview from './preview.vue';

    interface Props {
        show: boolean;

    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }
    const showPreview = ref(false);
    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();
    const currItem = ref<Object>({});
    const { t } = useI18n();

    const PARAMS: any = ({
        DEPOSIT_DESCRIBE: '',
        DEPOSIT_SUCCESS: '',
        WITH_DRAW: '',
        WITH_DRAW_SUCCESS: '',
        WITH_DRAW_ERROR: '',
    });

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    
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
        1: t('指令'),
        2: t('链接'),
        3: t('游戏群'),
        4: t('上下分群'),
    };


    const title: any = {
        DEPOSIT_DESCRIBE: '上分机器人回复',
        DEPOSIT_SUCCESS: '上分确认回复',
        // DEPOSIT_ERROR: '',
        WITH_DRAW: '下分机器人回复',
        WITH_DRAW_SUCCESS: '下分确认回复',
        WITH_DRAW_ERROR: '下分失败回复',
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
            title: t('按钮名称'),
            key: 'buttonName',
            width: '150',
            align: 'center',
        },
        {
            title: t('类型'),
            key: 'buttonType',
            width: '100',
            align: 'center',
            render(rowData) {
                return h('span', BUTTON_TYPE[rowData.buttonType]);
            },
        },
        {
            title: t('指令'),
            key: 'buttonValue',
            width: '100',
            align: 'center',
        },
        {
            title: t('操作'),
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
                                default: () => [h(TheIcon, { icon: 'tabler:edit' }), t('编辑')],
                            },
                        ),
                        h(
                            NButton,
                            {
                                type: 'error',
                                size: 'small',
                                onClick() {
                                    formSections.value.forEach(item => {
                                        if (item.replayCode == rowData.replayCode) {
                                            item.replayButtonCoList.splice(rowIndex, 1)[0];
                                        }
                                    });
                                },
                            },
                            {
                                default: () => [h(TheIcon, { icon: 'fluent:delete-24-regular' }), t('删除')],
                            },
                        ),
                    ],
                );
            },
        },
    ];
    const confirm = (value) => {
        formSections.value.forEach(item => {
            if (item.replayCode == replayCode.value) {
                if (item.replayButtonCoList.length < 4) item.replayButtonCoList.push(value as never);
                else window.$message?.warning(t('最多只能添加四个按钮'));
            }
        });
    };
    const editConfirm = (value) => {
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
            emit('getData');
            resetFormSections()
        } finally {
            setModalLoading(false);
        }
    };


    const buttonList = ref([]);

const _getInstructionList = async () => {
        const {datas} = await getInstructionList();
       buttonList.value = datas;
    };


    const previewHandle = () => {
        showPreview.value = true;
    };

    const sortUp = (data) => {
        console.log('aaaa');
        const altered = buttonList.value.filter(item => item.sort === data.sort - 1)[0];
        buttonList.value = cloneDeep(
            buttonList.value.map(item => {
                if (item.sort === data.sort - 1) {
                    return { ...data, sort: data.sort - 1 };
                }
                if (item.sort === data.sort) {
                    return { ...altered, sort: data.sort };
                }
                return item;
            }),
        );
    };

    const sortDown = (data) => {
        const altered = buttonList.value.filter(item => item.sort === data.sort + 1)[0];
        buttonList.value = cloneDeep(
            buttonList.value.map(item => {
                if (item.sort === data.sort) {
                    return { ...altered, sort: data.sort };
                }
                if (item.sort === data.sort + 1) {
                    return { ...data, sort: data.sort + 1 };
                }
                return item;
            }),
        );
        console.log(buttonList.value);
    };



    watch(
        () => showModal.value,
        n => {
            if (n) {
                _getInstructionList();
            }
        },
    );

</script>
<template>
    <n-drawer v-model:show="showModal" width="800">
        <n-drawer-content :title="$t('菜单设置')" closable>
            <n-scrollbar>
                <div class="pr-30px">
                 
                    <div class="font-bold text-16 mb-10px">{{ $t('机器人菜单按钮') }}</div>  
                    <n-form-item label-placement="left" label-align="left">
                <div flex-1>
                    <n-space inline>
                        <n-button type="primary" size="small" @click="addHandle()">
                            <template #icon>
                                <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                            </template>
                            {{ $t('新增') }}
                        </n-button>
                        <n-button type="primary" size="small" @click="previewHandle()">
                            <template #icon>
                                <TheIcon icon="ant-design:caret-up-filled" :size="16" />
                            </template>
                            {{ $t('预览') }}
                        </n-button>
                    </n-space>
                    <CustomdataTable
                        class="mt-20"
                        size="small"
                        striped
                        :single-line="false"
                        :columns="buttonColumns"
                        :data="buttonList"
                        :remote="true"
                        >
                        <template #empty>
                            <n-empty :description="$t('无数据')" />
                        </template>
                    </CustomdataTable>
                    </div>
                    </n-form-item>
                </div>
            </n-scrollbar>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submitForm" :loading="modalLoading">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
    <addEdit v-model:show="showAddEdit" @confirm="confirm" :buttonNamesList="buttonNamesList" :replayCode="replayCode"
        :currItem="currItem" :settingType="1" :groupChatList1="groupChatList1" :groupChatList2="groupChatList2"
        @editConfirm="editConfirm" />
        <preview v-model:show="showPreview" @handleOrder="handleOrder" :buttonList="buttonList" />
</template>
