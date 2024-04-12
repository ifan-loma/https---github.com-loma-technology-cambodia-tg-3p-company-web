<script lang="ts" setup>
    import type { FormRules } from 'naive-ui';
    import { getTreeIds } from '@/utils';
    import { useCustomModal, useCustomForm, useParams } from '@/hooks';
    import { postsaveRole, postupdateRole } from '@/api';
    import { difference, sortedUniq } from 'lodash-es';

    interface Props {
        curItemdetail: Partial<Request_API.roleResult>;
        menus: Partial<Request_API.menuResult>[];
        show: boolean;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        id: null,
        name: '',
        menuIds: [],
        dataScope: 'CREATOR',
        remarks: '',
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('新增角色'), t('编辑角色')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams<Partial<Request_API.saveRoleParams>>(PARAMS, props);

    const allMenuChecked = ref(false);
    const tree = ref();
    const treeIds = computed(() => getTreeIds(props.menus));
    const treeParentIds = computed(() => sortedUniq(getTreeIds(props.menus, 'subMenus', 'parentId').filter(item => item)));

    const rules: FormRules = {
        name: {
            required: true,
            trigger: ['blur', 'change'],
            message: t('请输入角色名称'),
        },
        remarks: {
            required: true,
            trigger: ['blur', 'change'],
            message: t('请输入角色描述'),
        },
        menuIds: {
            type: 'array',
            required: true,
            trigger: ['blur', 'change'],
            message: t('请选择权限'),
        },
    };

    const handleConfirm = async () => {
        const ids = Array.from(getCheckedDataIds()) as number[];
        const reqParams = {
            ...params.value,
            menuIds: ids.filter(item => item),
        };
        console.log('reqParams', reqParams);
        setModalLoading(true);
        try {
            !isEdit.value
                ? await postsaveRole({
                      params: reqParams,
                  })
                : await postupdateRole({
                      params: reqParams,
                  });
            window.$notification?.success({ title: t('操作成功'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const updateCheckedKeys = (keys: number[]) => {
        params.value.menuIds = keys;
        if (keys.length === treeIds.value.length) {
            params.value.dataScope = 'ALL';
            allMenuChecked.value = true;
        } else {
            params.value.dataScope = 'CREATOR';
            allMenuChecked.value = false;
        }
    };

    const getCheckedDataIds = () => {
        const ids = tree.value.getCheckedData().options.map(item => item?.id);
        const parentIds = tree.value
            .getCheckedData()
            .options.map(item => item?.parentId)
            .filter(item => item);
        return sortedUniq([...ids, ...parentIds]);
    };

    const selectAllMenu = v => {
        params.value.menuIds = v ? treeIds.value : [];
        params.value.dataScope = v ? 'ALL' : 'CREATOR';
        console.log(' params.value', params.value.menuIds);
    };

    const handleParams = () => {
        generateParams();
        allMenuChecked.value = props.curItemdetail
            ? ((props.curItemdetail.menuIds?.length && props.curItemdetail.dataScope === 'ALL') as boolean)
            : false;
        params.value.menuIds = difference(params.value.menuIds as number[], treeParentIds.value);
    };

    const handleInitParams = () => {
        initParams();
        allMenuChecked.value = false;
    };

    const handleInit = () => (props.curItemdetail.id ? handleParams() : handleInitParams());
</script>
<template>
    <CustomModal v-model:show="showModal" class="w-600" :loading="modalLoading" :title="title" :handleInit="handleInit" @submit="submit">
        <CustomForm ref="formRef" :rules="rules" :model="params" @handle="handleConfirm">
            <n-form-item path="name" :label="$t('角色名称')">
                <CustomInput v-model:value="params.name" :placeholder="$t('请输入角色名称')" />
            </n-form-item>
            <n-form-item :label="$t('角色描述')" path="remarks">
                <CustomInput
                    type="textarea"
                    show-count
                    v-model:value="params.remarks"
                    :placeholder="$t('请输入角色描述')"
                    :maxlength="100"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }" />
            </n-form-item>
            <n-form-item :label="$t('角色权限')" path="menuIds">
                <n-checkbox v-model:checked="allMenuChecked" :label="$t('选择全部')" @update:checked="selectAllMenu" />
            </n-form-item>
            <n-form-item label="&nbsp;" :show-feedback="false">
                <n-card size="small">
                    <n-scrollbar class="max-h-300">
                        <n-tree
                            ref="tree"
                            :checked-keys="params.menuIds"
                            check-on-click
                            show-line
                            block-line
                            cascade
                            checkable
                            :selectable="false"
                            children-field="subMenus"
                            key-field="id"
                            label-field="name"
                            :data="menus"
                            @update:checked-keys="updateCheckedKeys" />
                    </n-scrollbar>
                </n-card>
            </n-form-item>
        </CustomForm>
    </CustomModal>
</template>
