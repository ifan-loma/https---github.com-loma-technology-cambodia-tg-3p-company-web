<!--
 * @Author: your name
 * @Date: 2024-03-08 18:31:12
 * @LastEditors: your name
 * @LastEditTime: 2024-04-02 09:49:43
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\agentCenterAgentList\components\treeTable.vue
-->

<script lang="tsx" setup>
    import { queryAgentTreeList } from '@/api';
    import { TheIcon } from '@/components/custom';
    import { TreeOption } from 'naive-ui';

    const agentAccount = ref('');
    const treeData = [
        {
            label: '平台代理',
            key: 0,
            children: [
                {
                    label: 'zale1',
                    key: 1,
                    children: [
                        {
                            label: 'zale11',
                            key: 11,
                            children: [
                                {
                                    label: 'zale111',
                                    key: 111,
                                },
                            ],
                        },
                        {
                            label: 'zale12',
                            key: 12,
                        },
                        {
                            label: 'zale13',
                            key: 13,
                        },
                    ],
                },
                {
                    label: 'zale2',
                    key: 2,
                    children: [
                        {
                            label: 'zale21',
                            key: 21,
                        },
                    ],
                },
                {
                    label: 'zale3',
                    key: 3,
                    children: [
                        {
                            label: 'zale31',
                            key: 31,
                        },
                    ],
                },
                {
                    label: 'zale4',
                    key: 4,
                    children: [
                        {
                            label: 'zale41',
                            key: 41,
                        },
                    ],
                },
                {
                    label: 'zale5',
                    key: 5,
                    children: [
                        {
                            label: 'zale51',
                            key: 51,
                        },
                    ],
                },
            ],
        },
    ];
    const defaultExpandedKeys = ref(['40', '41']);

    const renderSwitcherIcon = ({ expanded }) => {
        return expanded ? (
            <TheIcon icon="ant-design:minus-outlined" size={14}></TheIcon>
        ) : (
            <TheIcon icon="ant-design:plus-outlined" size={14}></TheIcon>
        );
    };

    const renderPrefix = () => {
        return <TheIcon icon="ant-design:user-outlined" size={14}></TheIcon>;
    };
    const renderLabel = ({ option }: { option: TreeOption }) => {
        return (
            <span>
                <span>{option.label}</span>
                <span class="text-green-400 ml-6">(1/10)</span>
            </span>
        );
    };

    const getData = async () => {
        const { datas } = await queryAgentTreeList({
            params: {
                accountName: '',
            },
        });
        console.log(datas);
    };

    onMounted(() => {
        getData();
    });
</script>
<template>
    <n-layout-sider>
        <n-space class="mb-10">
            <n-input v-model:value="agentAccount" :placeholder="$t('请输入代理账号')"></n-input>
            <n-button type="primary">
                <template #icon>
                    <TheIcon icon="ant-design:search-outlined" :size="16" />
                </template>
                {{ $t('查询') }}
            </n-button>
        </n-space>
        <n-tree
            block-line
            :data="treeData"
            :render-switcher-icon="renderSwitcherIcon"
            :default-expanded-keys="defaultExpandedKeys"
            :render-prefix="renderPrefix"
            :render-label="renderLabel"
            expand-on-click
            show-line />
    </n-layout-sider>
</template>
