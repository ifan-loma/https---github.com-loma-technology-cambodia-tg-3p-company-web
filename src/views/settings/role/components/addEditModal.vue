<script lang="ts" setup>
    import { postsaveRole, postupdateRole } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { getTreeIds } from '@/utils';
    import { difference, sortedUniq } from 'lodash-es';
    import type { FormRules } from 'naive-ui';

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
        roleName: '',
        menuIds: [],
        dataScope: 'CREATOR',
        remarks: '',
        idType: 1,
    };

    const { t } = useI18n();
    const { title, modalLoading, showModal, isEdit, setModalLoading } = useCustomModal(props, emit, {
        title: [t('add_new_role'), t('edit_role')],
    });
    const { formRef, submit } = useCustomForm();
    const { params, initParams, generateParams } = useParams<Partial<Request_API.saveRoleParams>>(PARAMS, props);

    const allMenuChecked = ref(false);
    const tree = ref();
    const treeIds = computed(() => getTreeIds(props.menus));
    const treeParentIds = computed(() => sortedUniq(getTreeIds(props.menus, 'subMenus', 'parentId').filter(item => item)));

    const rules: FormRules = {
        roleName: {
            required: true,
            trigger: ['blur', 'change'],
            message: t('please_enter_role'),
        },
    };

    const handleConfirm = async () => {
        const ids = Array.from(getCheckedDataIds()).filter(item => item) as number[];
        const reqParams = {
            ...params.value,
            menuIds: ids,
        };
        setModalLoading(true);
        try {
            !isEdit.value
                ? await postsaveRole({
                      params: reqParams,
                  })
                : await postupdateRole({
                      params: reqParams,
                  });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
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
            <n-form-item path="roleName" :label="$t('role_name')">
                <CustomInput v-model:value="params.roleName" :placeholder="$t('please_enter_role')" />
            </n-form-item>
            <n-form-item :label="$t('role_description')" path="remarks">
                <CustomInput
                    type="textarea"
                    show-count
                    v-model:value="params.remarks"
                    :placeholder="$t('please_enter_role_description')"
                    :maxlength="100"
                    :autosize="{
                        minRows: 4,
                        maxRows: 6,
                    }" />
            </n-form-item>
            <n-form-item :label="$t('menu')" :show-feedback="false">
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
