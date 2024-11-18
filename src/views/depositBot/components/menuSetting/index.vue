<script lang="tsx" setup>
    import { deleteRobotInstruction, getRobotInstructionList, saveRobotInstruction, updateRobotInstruction } from '@/api';
    import { useCustomModal, useLoading } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { DataTableColumns, NButton, NSpace } from 'naive-ui';
    import TheIcon from '~/src/components/custom/TheIcon.vue';
    import addEdit from './addEdit.vue';
    import preview from './preview.vue';

    const currItem = ref<Request_API.RobotInstruction>();

    const buttonList = ref<Request_API.RobotInstruction[]>([]);

    const { setLoading } = useLoading();

    const { loading: tableLoading, setLoading: setTableLoading } = useLoading();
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
    const { t } = useI18n();

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);

    const showAddEdit = ref(false);

    const BUTTON_TYPE: { [key: number]: string } = {
        1: t('instruction'),
        2: t('link'),
        3: t('Game_group'),
        4: t('Up_and_down_grouping'),
    };

    const buttonColumns = computed<DataTableColumns<Request_API.RobotInstruction>>(() => {
        return [
            {
                title: t('Button_name'),
                key: 'buttonName',
                width: '120',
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
                width: '250',
                align: 'center',
            },
            {
                title: t('sort'),
                key: 'sort',
                width: '100',
                align: 'center',
                render(rowData, index) {
                    return (
                        <NSpace inline>
                            {index === 0 ? (
                                <div onClick={() => sortDown(rowData)} class="cursor-pointer">
                                    <TheIcon icon="vaadin:arrow-down" />
                                </div>
                            ) : index === buttonList.value.length - 1 ? (
                                <div onClick={() => sortUp(rowData)} class="cursor-pointer">
                                    <TheIcon icon="vaadin:arrow-up" />
                                </div>
                            ) : (
                                <div class="flex">
                                    <div onClick={() => sortDown(rowData)} class="cursor-pointer mr-10">
                                        <TheIcon icon="vaadin:arrow-down" />
                                    </div>
                                    <div onClick={() => sortUp(rowData)} class="cursor-pointer">
                                        <TheIcon icon="vaadin:arrow-up" />
                                    </div>
                                </div>
                            )}
                        </NSpace>
                    );
                },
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
                                    loading: rowData.loading,
                                    onClick() {
                                        // buttonList.value.splice(rowIndex, 1);
                                        _deleteRobotInstruction(rowData);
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
    });

    const _deleteRobotInstruction = async (data: Request_API.RobotInstruction) => {
        buttonList.value = buttonList.value.map(item => {
            if (item.id === data.id) {
                return { ...item, loading: true };
            }
            return item;
        });
        try {
            await deleteRobotInstruction(data.id as number);
            await _getRobotInstructionList();
            const updatedData = buttonList.value
                .filter(item => item.id !== data.id)
                .map((item, index) => ({
                    ...item,

                    sort: index,
                }));
            await updateRobotInstruction({ params: updatedData });
        } catch (error) {
            // endLoading();
        } finally {
            // endLoading();
        }
    };

    const addHandle = () => {
        showAddEdit.value = true;
    };

    const confirm = async (value: Request_API.RobotInstruction) => {
        setLoading(true);
        try {
            !value.id
                ? await saveRobotInstruction({
                      params: { ...value, sort: buttonList.value.length },
                  })
                : await updateRobotInstruction({
                      params: buttonList.value.map((item, index) => {
                          if (item.id === value.id) return { ...value };
                          return { ...item };
                      }),
                  });
            _getRobotInstructionList();
            currItem.value = {} as Request_API.RobotInstruction;
        } finally {
            setLoading(false);
        }
    };
    const submitForm = async () => {
        setModalLoading(true);
        try {
            const data = buttonList.value.map((item, index) => ({
                ...item,
                sort: index,
            }));
            await updateRobotInstruction({ params: data });

            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
        } finally {
            setModalLoading(false);
        }
    };

    const _getRobotInstructionList = async () => {
        setTableLoading(true);
        try {
            const { datas } = await getRobotInstructionList();

            buttonList.value = datas;
        } finally {
            setTableLoading(false);
        }
    };

    const previewHandle = () => {
        showPreview.value = true;
    };

    const sortUp = data => {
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

    const sortDown = data => {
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

    const handleOrder = async (data: Request_API.RobotInstruction[]) => {
        buttonList.value = cloneDeep(
            data.map((item, index) => {
                return { ...item, sort: index };
            }),
        );
    };

    watch(
        () => showModal.value,
        n => {
            if (n) {
                buttonList.value = [];
                _getRobotInstructionList();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="800" :mask-closable="false">
        <n-drawer-content :title="$t('Menu_settings')" closable>
            <n-scrollbar>
                <div class="pr-30px">
                    <div class="font-bold text-16 mb-10px">{{ $t('Robot_menu_button') }}</div>
                    <n-form-item label-placement="left" label-align="left">
                        <div flex-1>
                            <n-space inline>
                                <n-button type="primary" size="small" @click="addHandle()">
                                    <template #icon>
                                        <TheIcon icon="ant-design:plus-circle-outlined" :size="16" />
                                    </template>
                                    {{ $t('add') }}
                                </n-button>
                                <n-button type="primary" size="small" @click="previewHandle()">
                                    <template #icon>
                                        <TheIcon icon="ant-design:caret-up-filled" :size="16" />
                                    </template>
                                    {{ $t('Preview') }}
                                </n-button>
                            </n-space>
                            <n-data-table
                                class="mt-20"
                                size="small"
                                striped
                                :single-line="false"
                                :columns="buttonColumns"
                                :data="buttonList"
                                :remote="true"
                                :loading="tableLoading">
                                <template #empty>
                                    <n-empty :description="$t('no_data_available')" />
                                </template>
                            </n-data-table>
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
    <addEdit v-model:show="showAddEdit" @confirm="confirm" :buttonList="buttonList" :currItem="currItem" />
    <preview v-model:show="showPreview" @handleOrder="handleOrder" :buttonList="buttonList" />
</template>
