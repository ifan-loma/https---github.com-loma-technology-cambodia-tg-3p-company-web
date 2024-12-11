<script lang="ts" setup>
    import { postmenuSaveOrUpdate } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { type FormRules } from 'naive-ui';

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

    const treeForeach = (tree: any, func: any) => {
        tree.forEach((data: any) => {
            func(data);
            data.subMenus && treeForeach(data.subMenus, func); // 遍历子树
        });
    };

    const MENU_OPTIONS = computed(() => {
        treeForeach(props.dataList, (node: any) => {
            node.name = t(node.name);
        });
        return [
            {
                name: t('main_category'),
                id: 0,
                subMenus: props.dataList,
            },
        ];
    });

    const title = computed(() => (!isEdit.value ? t('add_new_menu') : props.curItemdetail.modeltype ? t('add_submenu') : t('edit_menu')));

    const rules = computed<FormRules>(() => {
        return {
            name: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('please_enter_menu'),
            },
            authorizationId: {
                required: true,
                trigger: ['input', 'blur'],
                message: t('please_enter_authorization'),
            },
            url: {
                required: params.value.menuType !== 'B',
                trigger: ['input', 'blur'],
                message: t('please_enter_link'),
            },
            sort: {
                type: 'number',
                required: true,
                trigger: ['input', 'blur'],
                message: t('please_enter_sorting'),
            },
            iconurl: {
                required: params.value.menuType !== 'B',
                message: t('please_select_an'),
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
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
            <n-form-item :label="$t('parent_menu')">
                <n-tree-select v-model:value="params.parentId" :options="MENU_OPTIONS" children-field="subMenus" key-field="id" label-field="name" />
            </n-form-item>
            <n-form-item :label="$t('menu_type')">
                <n-radio-group v-model:value="params.menuType" name="menuType">
                    <n-space>
                        <n-radio value="C">{{ $t('column') }}</n-radio>
                        <n-radio value="P">{{ $t('page') }}</n-radio>
                        <n-radio value="B">{{ $t('button') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
            <n-form-item :label="$t('menu_name')" path="name">
                <CustomInput v-model:value="params.name" />
            </n-form-item>
            <n-form-item :label="$t('link_url')" path="url" v-show="params.menuType !== 'B'">
                <CustomInput v-model:value="params.url" />
            </n-form-item>
            <n-form-item :label="$t('authorization_identifier')" path="authorizationId">
                <CustomInput v-model:value="params.authorizationId" />
            </n-form-item>
            <n-grid :cols="24" :x-gap="24">
                <n-form-item-gi :span="12" :label="$t('display_order')" path="sort">
                    <n-input-number v-model:value="params.sort" :max="99" :min="1" placeholder="1~99" />
                </n-form-item-gi>
                <n-form-item-gi :span="12" :label="$t('is_displayed')" path="visible" v-show="params.menuType !== 'B'" label-width="121px">
                    <n-radio-group v-model:value="params.visible" name="visible">
                        <n-space>
                            <n-radio :value="true">{{ $t('yes') }}</n-radio>
                            <n-radio :value="false">{{ $t('no') }}</n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item-gi>
            </n-grid>
            <n-form-item :label="$t('menu_icon')" path="iconurl" v-show="params.menuType !== 'B'">
                <IconPicker v-model:value="params.iconurl" />
            </n-form-item>
            <n-form-item :label="$t('menu_status')" path="enabled">
                <n-radio-group v-model:value="params.isEnabled" name="enabled">
                    <n-space>
                        <n-radio :value="true">{{ $t('normal') }}</n-radio>
                        <n-radio :value="false">{{ $t('disable') }}</n-radio>
                    </n-space>
                </n-radio-group>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
