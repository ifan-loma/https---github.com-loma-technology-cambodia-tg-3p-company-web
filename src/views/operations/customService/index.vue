<script lang="tsx" setup>
    import { getfindCustomerService, postDeleteCustomerservice, postupdateStatusCustomerservice } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { NAvatar, NButton, NSpace, NSwitch, type DataTableColumns } from 'naive-ui';
    import { addEditModal } from './components';

    defineOptions({
        name: 'customService',
    });

    const { t } = useI18n();

    const status = [
        {
            label: t('all'),
            value: '',
        },
        {
            label: t('normal'),
            value: true,
        },
        {
            label: t('disable'),
            value: false,
        },
    ];

    const params = ref({
        serviceLink: '',
        serviceName: '',
        serviceAccount: '',
        isEnabled: '',
        pageSize: 20,
        pageNum: 1,
    });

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
    } = useList({
        params,
        queryMethod: getfindCustomerService,
        rangeOptions: ['creationTimeFrom', 'creationTimeTo'],
        handleOptions: [
            {
                event: 'delete',
                asyncFunction: postDeleteCustomerservice,
                text: t('are_you_sure_you_want'),
                successText: t('operation_successful'),
            },
        ],
    });
    const handleStatus = async (rowData: Request_API.customerServiceRes) => {
        rowData.loading = true;
        try {
            await postupdateStatusCustomerservice({ params: { id: rowData.id, isEnabled: rowData.isEnabled ? false : true } });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            rowData.isEnabled = !rowData.isEnabled;
        } finally {
            rowData.loading = false;
        }
    };
    const columns: DataTableColumns<Request_API.customerServiceRes> = [
        {
            title: t('name'),
            key: 'serviceName',
            width: 150,
            align: 'center',
            fixed: 'left',
        },

        {
            title: t('account'),
            key: 'serviceAccount',
            width: 150,
            align: 'center',
        },
        {
            title: t('link'),
            key: 'serviceLink',
            width: 200,
            align: 'center',
            ellipsis: {
                tooltip: true,
            },
        },
        {
            title: t('status'),
            key: 'isEnabled',
            align: 'center',
            width: 100,
            render(row) {
                return (
                    <NSwitch
                        value={row.isEnabled}
                        loading={row.loading}
                        onUpdateValue={() => {
                            handleStatus(row);
                        }}>
                        {{ checked: () => t('open'), unchecked: () => t('close') }}
                    </NSwitch>
                );
            },
        },
        {
            title: t('logo'),
            key: 'logo',
            width: 150,
            align: 'center',
            render(row) {
                return <NAvatar src={row.logo} size={32} round></NAvatar>;
            },
        },

        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 200,
        },
        {
            title: t('last_operator'),
            key: 'updatedBy',
            align: 'center',
            width: 150,
        },

        {
            title: t('operation'),
            key: 'operate',
            align: 'center',
            width: 160,
            fixed: 'right',
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit"></TheIcon> }}
                        </NButton>
                        <NButton text type="error" onClick={() => handleMap.delete(row.id)}>
                            {{ default: () => t('delete'), icon: () => <TheIcon icon="ep:delete"></TheIcon> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-10 flex-col">
        <n-space vertical class="mb-10">
            <n-space>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('name')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.serviceName" :placeholder="$t('please_enter')" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('account')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.serviceAccount" :placeholder="$t('please_enter')" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('status')">
                    <n-select class="!w-120" v-model:value="params.isEnabled" :options="status" />
                </n-form-item>
                <n-form-item label-placement="left" :show-feedback="false" :label="$t('link')">
                    <CustomInput class="!w-150" type="text" v-model:value="params.serviceLink" :placeholder="$t('please_enter')" />
                </n-form-item>
                <n-button type="success" @click="handleQuery" :loading="searchLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ion:ios-search" :size="20" />
                    </template>
                    {{ $t('query') }}
                </n-button>
                <n-button @click="handleReset" type="warning" :loading="resetLoading" v-auth="'query'">
                    <template #icon>
                        <TheIcon icon="ant-design:reload-outlined" />
                    </template>
                    {{ $t('reset') }}
                </n-button>
                <n-button type="primary" @click="handleShowModal()" v-auth="'add'">
                    <template #icon>
                        <TheIcon icon="ep:plus" />
                    </template>
                    {{ $t('New_customer_service') }}
                </n-button>
            </n-space>
        </n-space>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
        <addEditModal :curItemdetail="curItemdetail" v-model:show="showModel" @getData="getData" />
    </CommonPage>
</template>
