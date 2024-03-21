<script lang="tsx" setup>
    import { type DataTableColumns, NButton, NSpace, FormRules } from 'naive-ui';
    import { TheIcon, IconButton, CustomImage } from '@/components/custom/index';
    import addEditModal from './component/addEditModal.vue';
    import { useLangStore } from '@/store';
    import { useCustomForm, useParams, useLoading } from '@/hooks';

    const { loading, setLoading } = useLoading();

    const { t } = useI18n();
    const langStore = useLangStore();
    const PARAMS = {
        id: null,
        ip: '',
        remark: '',
    };

    const { formRef, submit } = useCustomForm();
    const { params } = useParams<Request_API.saveIPParams>(PARAMS);
    const showModel = ref(false);
    const curItemdetail = ref({});
    const rules: FormRules = {
        ip: [
            { required: true, message: t('请输入IP'), trigger: ['blur', 'input'] },
            { pattern: /^(\d{1,3}\.){3}\d{1,3}$/, message: t('IP格式不正确'), trigger: 'blur' },
        ],
    };

    const data = [
        { id: 1, name: 1111 },
        { id: 2, name: 2222 },
        { id: 3, name: 333 },
        { id: 4, name: 443534 },
        { id: 5, name: 566 },
    ];
    const columns = computed(() => {
        const dynamicColumns = langStore.getlanguageLabel?.map(item => {
            return {
                title: t(item.languageName) + ' ' + t('标题'),
                key: item.langCode,
                align: 'center',
                width: 150,
                ellipsis: {
                    tooltip: true,
                },
                render(row: any) {
                    const languageDetails = row.detailsList.find(detail => detail.languageCode === item.langCode);
                    return <NSpace justify="center">{languageDetails ? languageDetails.messageTitle : '-'}</NSpace>;
                },
            };
        });
        const actions = [
            {
                title: t('奖品中文名称'),
                key: 'name',
                width: 150,
                align: 'center',
            },
            {
                title: t('奖品英文名称'),
                key: 'name',
                width: 150,
                align: 'center',
            },

            {
                title: t('奖品柬文名称'),
                key: 'name',
                width: 150,
                align: 'center',
            },
            {
                title: t('奖品类型'),
                key: 'name',
                width: 150,
                align: 'center',
            },
            {
                title: t('奖品图片'),
                key: 'name',
                width: 200,
                align: 'center',
                render(row) {
                    return <CustomImage src={row.gameImgApp}></CustomImage>;
                },
            },
            {
                title: t('金额'),
                key: 'name',
                width: 150,
                align: 'center',
            },
            {
                title: t('免费转中奖概率权重'),
                key: 'name',
                width: 150,
                align: 'center',
            },
            {
                title: t('超级转中奖概率权重'),
                key: 'name',
                width: 150,
                align: 'center',
            },
            {
                title: t('操作'),
                key: 'index',
                align: 'center',
                width: 100,
                fixed: 'right',
                render(row) {
                    return (
                        <NSpace justify="center">
                            <IconButton
                                text={t('编辑')}
                                icon="ant-design:edit-outlined"
                                type="info"
                                onClick={() => handleShowModal(row)}
                                auth="edit"
                            />
                        </NSpace>
                    );
                },
            },
        ];
        return [...dynamicColumns, ...actions] as DataTableColumns<any>;
    });
    // const columns: DataTableColumns<any> = [
    //     {
    //         title: t('位置'),
    //         key: 'id',
    //         width: 50,
    //         align: 'center',
    //     },

    // ];

    const postData = async () => {
        setLoading(true);
        try {
            // isEdit.value ? await putupdateIP({ params: params.value }) : await postSaveIp({ params: params.value });
            // window.$notification?.success({ title: isEdit.value ? t('编辑白名单') : t('新增白名单'), duration: 1000 });
        } finally {
            setLoading(false);
        }
    };
</script>

<template>
    <n-card class="flex-1 p-5 max-w-1000 h-100%">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('免费转')" :required="true" path="ip">
                    <CustomInput v-model:value="params.ip" :placeholder="$t(' 站点名称')">
                        <template #prefix>
                            {{ $t('登陆送') }}
                        </template>
                        <template #suffix>{{ $t('次抽奖') }}</template>
                    </CustomInput>
                </n-form-item-gi>
            </n-grid>
            <n-grid :cols="24" :x-gap="12">
                <n-form-item-gi :span="10" :label="$t('超级转')" :required="true" path="ip">
                    <CustomInput v-model:value="params.ip" :placeholder="$t(' 站点名称')">
                        <template #prefix>
                            {{ $t('没花费') }}
                        </template>
                        <template #suffix>{{ $t('元 送1次抽奖') }}</template>
                    </CustomInput>
                </n-form-item-gi>
            </n-grid>
            <n-space class="mb-10">
                <n-button @click="showModel = true" type="info" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:plus-circle-outlined" />
                    </template>
                    {{ $t('添加') }}
                </n-button>
                <CustomdataTable min-height="550" :columns="columns" :data="data" />
            </n-space>
            <n-grid :cols="24" :x-gap="12" class="mt-20">
                <n-form-item-gi :span="10" :label="$t('免费转奖金打码倍率')" :required="true" path="ip">
                    <CustomInput v-model:value="params.ip" :placeholder="$t(' 站点名称')">
                        <template #suffix>{{ $t('倍') }}</template>
                    </CustomInput>
                </n-form-item-gi>
            </n-grid>
        </CustomForm>
        <addEditModal v-model:show="showModel" :curItemdetail="curItemdetail" />
    </n-card>
</template>

<style lang="scss" scoped></style>
