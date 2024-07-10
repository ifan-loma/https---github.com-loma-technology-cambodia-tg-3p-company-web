<script lang="ts" setup>
    import { type FormRules, NInput } from 'naive-ui';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postmenuSaveOrUpdate } from '@/api';

    interface Props {
        show: boolean;
        curItemdetail: Partial<Request_API.menuResult>;
        dataList: any[];
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        name: '',
        parentId: 0,
        url: '',
        sort: null,
        authorizationId: '',
        menuType: 'C',
        visible: true,
        isEnabled: true,
        iconurl: '',
        id: 0,
        platformType: 2,
    };

    const { t } = useI18n();
    const { modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams(PARAMS, props);

    const MENU_OPTIONS = computed(() => [
        {
            name: t('主类目'),
            id: 0,
            subMenus: props.dataList,
        },
    ]);

    const title = computed(() => (!isEdit.value ? t('新增菜单') : props.curItemdetail.modeltype ? t('添加下级') : t('编辑菜单')));

    const rules = computed<FormRules>(() => {
        return {
            name: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('请输入菜单名称'),
            },
            authorizationId: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('请输入授权标识'),
            },
            url: {
                required: params.value.menuType !== 'B',
                trigger: ['input', 'blur'],
                message: t('请输入链接URL'),
            },
            sort: {
                type: 'number',
                required: true,
                trigger: ['input', 'blur'],
                message: t('请输入排序数字'),
            },
            iconurl: {
                required: params.value.menuType !== 'B',
                message: t('请选择图标'),
            },
        };
    });

    const handleConfirm = async () => {
        setModalLoading(true);
        try {
            if (params.value.menuType === 'B') {
                params.value.url = '';
                params.value.iconurl = '';
            }
            await postmenuSaveOrUpdate({ params: params.value });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleParams = () => {
        if (props.curItemdetail.modeltype) {
            initParams();
            params.value.parentId = props.curItemdetail.id as number;
            params.value.url = props.curItemdetail.url + '/';
            params.value.authorizationId = props.curItemdetail.authorizationId as string;
            params.value.menuType = props.curItemdetail.menuType === 'P' ? 'B' : 'P';
        } else {
            generateParams();
        }
    };

    const handleInit = () => (props.curItemdetail.id ? handleParams() : initParams());
</script>
<template>
    <CustomModal class="w-600" v-model:show="showModal" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="handleConfirm">
            <n-form-item :label="$t('上级菜单名称')">
                <n-tree-select v-model:value="params.parentId" :options="MENU_OPTIONS" children-field="subMenus" key-field="id" label-field="name" />
            </n-form-item>
            <n-form-item :label="$t('菜单类型')">
                <n-radio-group v-model:value="params.menuType" name="menuType">
                    <n-space>
                        <n-radio value="C">{{ $t('栏目') }}</n-radio>
                        <n-radio value="P">{{ $t('页面') }}</n-radio>
                        <n-radio value="B">{{ $t('按钮') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('菜单名称')" path="name">
                <CustomInput v-model:value="params.name" />
            </n-form-item>
            <n-form-item :label="$t('链接URL')" path="url" v-show="params.menuType !== 'B'">
                <CustomInput v-model:value="params.url" />
            </n-form-item>
            <n-form-item :label="$t('授权标识')" path="authorizationId">
                <CustomInput v-model:value="params.authorizationId" />
            </n-form-item>
            <n-grid :cols="24" :x-gap="24">
                <n-form-item-gi :span="12" :label="$t('显示排序')" path="sort">
                    <n-input-number v-model:value="params.sort" :max="99" :min="1" :showButton="false" placeholder="1~99" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('是否显示')" path="visible" v-show="params.menuType !== 'B'">
                    <n-radio-group v-model:value="params.visible" name="visible">
                        <n-space>
                            <n-radio :value="true">{{ $t('是') }}</n-radio>
                            <n-radio :value="false">{{ $t('否') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('菜单图标')" path="iconurl" v-show="params.menuType !== 'B'">
                <IconPicker v-model:value="params.iconurl" />
            </n-form-item>
            <n-form-item :label="$t('菜单状态')" path="enabled">
                <n-radio-group v-model:value="params.isEnabled" name="enabled">
                    <n-space>
                        <n-radio :value="true">{{ $t('正常') }}</n-radio>
                        <n-radio :value="false">{{ $t('停用') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
