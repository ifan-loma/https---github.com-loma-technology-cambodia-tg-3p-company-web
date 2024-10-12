<script lang="tsx" setup>
    import { deleteTelegramBot, _postfindTelegramBotList, postfindCommandSetting } from '@/api';
    import { IconButton, TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { noSideSpace } from '@/utils/common';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import { addEditModal, gameSetting } from './components';
    const { t } = useI18n();

    const params = ref({
        pageNum: 1,
        pageSize: 20,
        botName: '',
        botToken: '',
    });

    const showGameSettingModal = ref(false);
    const showGameSetting = async () => {
        try {
            // row.settingLoading = true;
            const { datas } = await postfindCommandSetting({
                params: { botReplayType: 'M2' },
            });
            console.log('datas', datas);
            // commandData.value = datas;
            //  curItemData.value = row;
            showGameSettingModal.value = true;
        } finally {
            // row.settingLoading = false;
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
            title: t('Token'),
            key: 'token',
            width: 220,
            align: 'center',
        },
        {
            title: t('关联群链接'),
            key: 'botPath',
            width: 150,
            align: 'center',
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
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space inline class="mb-10">
            <n-form-item label-placement="left" :show-feedback="false">
                <n-select class="w-160" v-model:value="params.type" :options="botDropDown" />
            </n-form-item>

            <n-form-item label-placement="left" :show-feedback="false">
                <CustomInput v-model:value="params.name" :allow-input="noSideSpace" />
            </n-form-item>

            <n-button @click="handleQuery" type="primary" :loading="searchLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" />
                </template>
                {{ $t('query') }}
            </n-button>
            <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                <template #icon>
                    <TheIcon icon="ant-design:reload-outlined" />
                </template>
                {{ $t('reset') }}
            </n-button>
            <n-button type="info" @click="handleShowModal()" v-auth="'add'">
                <template #icon>
                    <TheIcon icon="ant-design:plus-circle-outlined" />
                </template>
                {{ $t('创建机器人') }}
            </n-button>
            <NButton type="info" @click="showGameSetting()">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" />
                </template>
                {{ $t('上下分指令') }}
            </NButton>
            <NButton type="info" @click="showGameSetting()">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" />
                </template>
                {{ $t('指令设置') }}
            </NButton>
            <NButton type="info" @click="showGameSetting()">
                <template #icon>
                    <TheIcon icon="ant-design:setting-outlined" />
                </template>
                {{ $t('菜单设置') }}
            </NButton>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal v-model:show="showModel" :dataList="dataList" :curItemdetail="curItemdetail" @getData="getData" />
        <!-- <gameSetting
            v-model:show="showGameSettingModal"
            @showGameSettingModal="showGameSettingModal = false"
            :curItemData="curItemData"
            :commandData="commandData" /> -->
    </CommonPage>
</template>
