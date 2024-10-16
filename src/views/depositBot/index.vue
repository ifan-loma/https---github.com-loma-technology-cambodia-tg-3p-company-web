<script lang="tsx" setup>
    import { deleteTelegramBot, _postfindTelegramBotList, postfindCommandSetting , _postUpdateTelegramBot} from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { noSideSpace } from '@/utils/common';
    import { NButton, NSpace, type DataTableColumns, NSwitch , type DialogReactive} from 'naive-ui';
    import { addEditModal, updownCommand, instructionSetting, menuSetting } from './components';
    import { useLoading } from '@/hooks';

    const { loading: updownCommandLoading, setLoading: setUpdownCommandLoading } = useLoading();
    const { loading: instructionLoading, setLoading: setInstructionLoading } = useLoading();
    const { loading: menuLoading, setLoading: setMenuLoading } = useLoading();

    const { t } = useI18n();
    const type = ref(0);
    const name = ref('');

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        botName: '',
        botToken: '',
    });

    const commandData = ref<any>({});
    const showGameSettingModal = ref(false);
    const showInstructionModal = ref(false);
    const showMenuModal = ref(false);

    const showGameSetting = async () => {
        try {
            setUpdownCommandLoading(true);
            const { datas } = await postfindCommandSetting({
                params: { botReplayType: 'M2' },
            });

            commandData.value = datas;

            showGameSettingModal.value = true;
        } finally {
            setUpdownCommandLoading(false);
        }
    };

    const showInstructionSetting = async () => {
        try {
            setInstructionLoading(true);
            const { datas } = await postfindCommandSetting({
                params: { botReplayType: 'M2' },
            });

            commandData.value = datas;

            showInstructionModal.value = true;
        } finally {
            setInstructionLoading(false);
        }
    };

    const showMenuSetting = async () => {
        try {
            setMenuLoading(true);
            showMenuModal.value = true;
        } finally {
            setMenuLoading(false);
        }
    };

    const {
        curItemdetail,
        showModel,
        dataList,
        tableLoading,
        searchLoading,
        resetLoading,
        handleMap,
        handleQuery,
        handleShowModal,
        handleReset,
        getData,
    } = useList<any, Request_API.menuResult>({
        params,
        queryMethod: _postfindTelegramBotList,
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: deleteTelegramBot,
                text: t('are_you_sure_you_want'),
                successText: t('operation_successful'),
            },
        ],
    });

    const columns: DataTableColumns<Request_API.menuResult> = [
        {
            title: t('机器人名称'),
            key: 'botName',
            width: 140,
            align: 'center',
            fixed: 'left',
        },
        {
            title: t('机器人地址'),
            key: 'botPath',
            width: 200,
            align: 'center',
        },
        {
            title: t('Token'),
            key: 'token',
            width: 200,
            align: 'center',
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 100,
            render(row: any) {
                return (
                    <NSwitch value={row.status} onUpdateValue={() => handleStatus(row)}>
                        {{ checked: () => t('enable'), unchecked: () => t('disable') }}
                    </NSwitch>
                );
            },
        },
        {
            title: t('creation_time'),
            key: 'createTime',
            width: 170,
            align: 'center',
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            width: 150,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <IconButton
                            text={t('edit')}
                            icon="ant-design:edit-outlined"
                            type="primary"
                            auth="edit"
                            onClick={() => {
                                handleShowModal(row);
                            }}
                        />
                        <IconButton
                            text={t('delete')}
                            icon="ant-design:delete-outlined"
                            type="error"
                            auth="delete"
                            onClick={() => handleMap.delete(row.id)}
                        />
                    </NSpace>
                );
            },
        },
    ];

    const botDropDown = [
        {
            label: t('机器人名称'),
            value: 0,
        },
        {
            label: t('机器人Token'),
            value: 1,
        },
    ];

    const handleStatus = (row: any) => {
        if (row.status) {
            const dialog = window.$dialog?.error({
                title: t('tip'),
                content: t('are_you') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await _postUpdateTelegramBot({ params: { ...row, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        } else {
            const dialog = window.$dialog?.success({
                title: t('tip'),
                content: t('are_you_sure') + '?',
                positiveText: t('confirm_'),
                negativeText: t('cancel'),
                onPositiveClick: async () => {
                    dialog.loading = true;
                    try {
                        await _postUpdateTelegramBot({ params: { ...row, status: Boolean(!row.status) } });
                        getData();
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                    } finally {
                        dialog.loading = false;
                    }
                },
            }) as DialogReactive;
        }
    };

    const _handleQuery = () => {
        params.value[type.value ? 'botToken' : 'botName'] = name.value;
        handleQuery();
    };
    const _handleReset = () => {
        type.value = 0;
        name.value = '';
        handleReset();
    };

    const handleSelect = (v: number) => {
        name.value = '';
        params.value.botToken = '';
        params.value.botName = '';
    };
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-160" v-model:value="type" :options="botDropDown" @update:value="handleSelect" />
            </n-form-item>
            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="name" :allow-input="noSideSpace" />
            </n-form-item>
            <n-button @click="_handleQuery()" type="primary" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="_handleReset()" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('创建机器人') }}
            </n-button>
            <NButton type="info" @click="showGameSetting()" :loading="updownCommandLoading">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" />
                </template>
                {{ $t('上下分指令') }}
            </NButton>
            <NButton type="info" @click="showInstructionSetting()" :loading="instructionLoading">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" />
                </template>
                {{ $t('回复设置') }}
            </NButton>
            <NButton type="info" @click="showMenuSetting()" :loading="menuLoading">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" />
                </template>
                {{ $t('菜单设置') }}
            </NButton>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" @getData="getData" />
        <updownCommand v-model:show="showGameSettingModal" :commandData="commandData" @getData="getData" />
        <instructionSetting v-model:show="showInstructionModal" :commandData="commandData" @getData="getData" />
        <menuSetting v-model:show="showMenuModal" @getData="getData" />
    </CommonPage>
</template>
