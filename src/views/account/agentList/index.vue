<script setup lang="tsx">
import { useList } from '@/hooks'
import { NButton, NSpace } from 'naive-ui'
import EditModel from './components/editModel.vue'

const { t } = useI18n()

const params = ref({
  pageNum: 1,
  pageSize: 20,
  agentName: '',
  loginStatus: '',
})

const { tableLoading, getData, handleReset, handleQuery, pagination, showModel, curItemdetail, handleShowModal, dataList } = useList({
  params,
  queryMethod: async () => {
    return {
      total: 100,
      datas: [{
        userName: '123',
        agentName: '123',
        currency: '123',
        directAgentNum: 123,
        teamAgentNum: 123,
        directMemberNum: 123,
        teamMemberNum: 123,
        creditBalance: 123,
        loginStatus: '123',
        lastLoginIp: '123',
        updateUser: '123',
        createTime: '123',
        updateTime: '123',
      }],
    }
  },
})

const columns: any = [
  {
    title: t('agent.account'),
    align: 'center',
    key: 'userName',
    width: 140,
    fixed: 'left',
  },
  {
    title: t('agent.name'),
    align: 'center',
    key: 'agentName',
    width: 140,
    fixed: 'left',
  },
  {
    title: t('agent.currency'),
    align: 'center',
    key: 'gender',
    width: 120,
  },
  {
    title: t('agent.directAgentNum'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.teamAgentNum'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.directMemberNum'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.teamMemberNum'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.creditBalance'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.loginStatus'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.lastLoginIp'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.updateUser'),
    align: 'center',
    key: 'status',
    width: 140,

  },
  {
    title: t('agent.createTime'),
    align: 'center',
    key: 'status',
    width: 170,
  },
  {
    title: t('agent.updateTime'),
    align: 'center',
    key: 'status',
    width: 170,
  },
  {
    title: t('agent.operation'),
    align: 'center',
    key: 'actions',
    fixed: 'right',
    width: 140,
    render: (row: any) => {
      return (
        <NSpace justify="center" align="center">
          <NButton
            type="primary"
            text
            onClick={() => handleShowModal(row)}
          >
            {{ default: () => '编辑', icon: () => <nova-icon icon="ep:edit" /> }}
          </NButton>
        </NSpace>
      )
    },
  },
]

onMounted(() => {
  getData()
})
</script>

<template>
  <AppMain>
    <template #header-extra>
      <NButton type="primary" @click="handleShowModal">
        <template #icon>
          <icon-park-outline-add-one />
        </template>
        {{ $t('addAgent') }}
      </NButton>
    </template>
    <NSpace>
      <n-form-item label-placement="left" :show-feedback="false" :label="t('agent.name')">
        <n-input v-model:value="params.agentName" :placeholder="t('agent.name')" />
      </n-form-item>
      <n-form-item label-placement="left" :label="t('agent.loginStatus')" :show-feedback="false">
        <n-input v-model:value="params.loginStatus" :placeholder="t('agent.loginStatus')" />
      </n-form-item>
      <n-flex class="ml-auto">
        <NButton type="primary" @click="handleQuery">
          <template #icon>
            <icon-park-outline-search />
          </template>
          {{ $t('search') }}
        </NButton>
        <NButton type="default" class="px-10px" rounded @click="handleReset">
          <template #icon>
            <nova-icon icon="material-symbols:refresh" />
          </template>
          {{ $t('reset') }}
        </NButton>
      </n-flex>
      <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" />
    </NSpace>
    <template #footer>
      <Custompagination :pagination="pagination">
        <template #total>
          <slot name="total" />
        </template>
      </Custompagination>
    </template>
    <EditModel v-model:show="showModel" :cur-itemdetail="curItemdetail" @get-data="getData" />
  </AppMain>
</template>
