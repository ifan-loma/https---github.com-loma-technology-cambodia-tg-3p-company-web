<script setup lang="tsx">
import { useBoolean } from '@/hooks'
import { fetchUserPage } from '@/service'
import { NButton, NSpace } from 'naive-ui'

const { bool: loading, setTrue: startLoading, setFalse: endLoading } = useBoolean(false)
const { bool: visible, setTrue: openModal } = useBoolean(false)

const { t } = useI18n()

const initialModel = {
  condition_1: '',
  condition_2: '',
  condition_3: '',
  condition_4: '',
}
const model = ref({ ...initialModel })

function sendMail(id?: number) {
  window.$message.success(`删除用户id:${id}`)
}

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
    key: 'age',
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
            onClick={() => handleEditTable(row)}
          >
            {{ default: () => '编辑', icon: () => <nova-icon icon="ep:edit" /> }}
          </NButton>
          <NButton
            type="error"
            text
            onClick={() => sendMail(row.id)}
          >
            {{ default: () => '删除', icon: () => <nova-icon icon="ep:delete" /> }}
          </NButton>
        </NSpace>
      )
    },
  },
]

const listData = ref<Entity.User[]>([])

onMounted(() => {
  getUserList()
})
const total = ref(0)
async function getUserList() {
  startLoading()
  await fetchUserPage().then((res: any) => {
    listData.value = res.data.list
    total.value = 100
    endLoading()
  })
}

function changePage() {
  getUserList()
}
function handleResetSearch() {
  model.value = { ...initialModel }
}

type ModalType = 'add' | 'edit'
const modalType = ref<ModalType>('add')
function setModalType(type: ModalType) {
  modalType.value = type
}

const editData = ref<Entity.User | null>(null)
function setEditData(data: Entity.User | null) {
  editData.value = data
}

function handleEditTable(row: Entity.User) {
  setEditData(row)
  setModalType('edit')
  openModal()
}
function handleAddTable() {
  openModal()
  setModalType('add')
}
</script>

<template>
  <AppMain>
    <template #header-extra>
      <NButton type="primary" @click="handleAddTable">
        <template #icon>
          <nova-icon icon="material-symbols:add-circle-outline" />
        </template>
        {{ $t('addAgent') }}
      </NButton>
    </template>
    <n-flex justify="space-between">
      <n-flex>
        <n-form-item :show-label="false" :show-feedback="false">
          <n-input v-model:value="model.condition_1" placeholder="UserName" />
        </n-form-item>
        <n-form-item path="condition_2" :show-label="false" :show-feedback="false">
          <n-input v-model:value="model.condition_2" placeholder="登录状态" />
        </n-form-item>
        <n-flex class="ml-auto">
          <NButton type="primary" @click="getUserList">
            <template #icon>
              <nova-icon icon="material-symbols:location-searching" />
            </template>
            {{ $t('search') }}
          </NButton>
          <NButton type="default" class="px-10px" rounded @click="handleResetSearch">
            <template #icon>
              <nova-icon icon="material-symbols:refresh" />
            </template>
            {{ $t('reset') }}
          </NButton>
        </n-flex>
      </n-flex>

      <n-data-table
        :bordered="true" :columns="columns" :data="listData" :loading="loading" size="small"
        :single-line="false"
        striped
      />
      <TableModal v-model:visible="visible" :type="modalType" :modal-data="editData" />
    </n-flex>
    <template #footer>
      <n-flex justify="left">
        <Pagination :count="total" @change="changePage" />
      </n-flex>
    </template>
  </AppMain>
</template>
