<!--
 * @Author: your name
 * @Date: 2024-03-08 18:31:12
 * @LastEditors: your name
 * @LastEditTime: 2024-04-09 14:23:42
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\treeTable.vue
-->

<script lang="tsx" setup>
    import { queryAgentTreeDatas, queryTreeAgentAccountName } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { TreeOption } from 'naive-ui';

    const treeData = ref<Request_API.queryAgentTreeDatasResParams[]>([]);
    const defaultExpandedKeys = ref([]);
    const { copy } = useClipboard();
    const { t } = useI18n();

    const props = defineProps<{
        accountName: string;
    }>();

    const name = ref('');

    const emit = defineEmits(['unpdate:accountName']);

    watch(
        () => props.accountName,
        accountName => {
            name.value = accountName;
        },
    );

    const expandedHandle = ({ option }: { option: TreeOption }) => {
        queryTrees({ option });
    };
    //查询下级代理
    const queryTrees = async ({ option }) => {
        if (option.directAgent?.toString() === '0' || option.children?.length) return;
        try {
            option.loading = true;
            const { datas } = await queryAgentTreeDatas({
                params: {
                    agentId: option.agentId,
                },
            });
            datas.data.forEach((item: any) => {
                option.children?.push({
                    agentName: item.agentName,
                    agentId: item.agentId,
                    directAgent: item.directAgent,
                    directMember: item.directMember,
                    loading: false,
                    children: [],
                });
            });
        } finally {
            option.loading = false;
        }
    };

    const renderSwitcherIcon = ({ option, expanded }: { option: TreeOption; expanded: boolean }) => {
        return expanded ? (
            <TheIcon icon="ant-design:minus-outlined" size={14}></TheIcon>
        ) : (
            <span
                onClick={() => {
                    expandedHandle({ option });
                }}>
                <TheIcon icon="ant-design:plus-outlined" size={14}></TheIcon>
            </span>
        );
    };

    const renderPrefix = ({ option }: { option: TreeOption }) => {
        return option.loading ? (
            <TheIcon icon="svg-spinners:wind-toy" size={14} color="green"></TheIcon>
        ) : (
            <TheIcon icon="ant-design:user-outlined" size={14}></TheIcon>
        );
    };

    const renderLabel = ({ option }: { option: TreeOption }) => {
        return (
            <n-space>
                <span>{option.agentName}</span>
                <n-gradient-text type="success">
                    ({option.directMember}/{option.directAgent})
                </n-gradient-text>
            </n-space>
        );
    };

    const getData = async () => {
        treeData.value = [];
        try {
            const { datas } = await queryAgentTreeDatas({
                params: {
                    agentId: 0,
                },
            });
            datas.data.forEach((item: any) => {
                treeData.value.push({
                    agentName: item.agentName,
                    agentId: item.agentId,
                    directAgent: item.directAgent,
                    directMember: item.directMember,
                    loading: false,
                    children: [],
                });
            });
        } catch (error) {
            console.error(error);
        }
    };

    const searchTree = async () => {
        if (!name.value) {
            window.$notification?.error({ title: t('请输入代理账号'), duration: 1000 });
            return;
        }
        treeData.value = [];
        try {
            const { datas } = await queryTreeAgentAccountName({
                params: {
                    accountName: name.value,
                },
            });
            datas.data.forEach((item: any) => {
                treeData.value.push({
                    agentName: item.agentName,
                    agentId: item.agentId,
                    directAgent: item.directAgent,
                    directMember: item.directMember,
                    loading: false,
                    children: [],
                });
            });
        } catch (error) {
            console.error(error);
        }
    };

    const nodeProps = ({ option }: { option: TreeOption }) => {
        return {
            onClick: () => {
                expandedHandle({ option });
            },
            onContextmenu(e: MouseEvent): void {
                e.preventDefault();
                const text = option.agentName as string;
                copy(text).then(() => {
                    window.$notification?.success({ title: `${t('复制成功')}：${text}`, duration: 1000 });
                });
            },
        };
    };

    const inputHandle = (val: string) => {
        emit('unpdate:accountName', val);
    };

    onMounted(() => {
        getData();
    });
</script>
<template>
    <div class="h-560">
        <n-space class="mb-25">
            <n-input-group>
                <CustomInput v-model:value="name" :placeholder="$t('请输入代理账号')" @input="inputHandle" clearable>
                    <template #prefix>
                        <TheIcon icon="ic:baseline-search" :size="24"></TheIcon>
                    </template>
                </CustomInput>
                <n-button type="success" @click="searchTree">{{ $t('查询') }}</n-button>
            </n-input-group>
        </n-space>
        <n-space>
            <TheIcon icon="ant-design:user-outlined"></TheIcon>
            {{ $t('平台代理') }}
            <n-gradient-text type="success">(1/10)</n-gradient-text>
        </n-space>
        <div v-if="!treeData.length" class="text-center mt-60">
            <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
        </div>
        <n-tree
            v-else
            block-line
            :data="treeData"
            :render-switcher-icon="renderSwitcherIcon"
            :default-expanded-keys="defaultExpandedKeys"
            :render-prefix="renderPrefix"
            :render-label="renderLabel"
            label-field="agentName"
            key-field="agentId"
            expand-on-click
            :node-props="nodeProps"
            :show-irrelevant-nodes="true"
            show-line />
    </div>
</template>
