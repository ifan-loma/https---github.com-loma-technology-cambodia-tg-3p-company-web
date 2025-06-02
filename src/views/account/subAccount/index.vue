<script setup lang="tsx">
import { useBoolean } from '@/hooks'
import { fetchUserPage } from '@/service'
import type { DataTableColumns } from 'naive-ui'
import { NButton, NPopconfirm, NSpace } from 'naive-ui'

const { bool: loading, setTrue: startLoading, setFalse: endLoading } = useBoolean(false)
const { bool: visible, setTrue: openModal } = useBoolean(false)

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
const columns: DataTableColumns<Entity.User> = [
  {
    title: 'S.No',
    align: 'center',
    key: 'userName',
  },
  {
    title: 'UserName',
    align: 'center',
    key: 'age',
  },
  {
    title: 'NickName',
    align: 'center',
    key: 'gender',
  },
  {
    title: 'Status',
    align: 'center',
    key: 'status',
  },
  {
    title: 'Role',
    align: 'center',
    key: 'status',
  },
  {
    title: 'Level',
    align: 'center',
    key: 'status',
  },
  {
    title: 'Register Time',
    align: 'center',
    key: 'status',
  },
  {
    title: 'Operation',
    align: 'center',
    key: 'actions',
    render: (row) => {
      return (
        <NSpace justify="center">
          <NButton
            size="small"
            onClick={() => handleEditTable(row)}
          >
            编辑
          </NButton>
          <NPopconfirm onPositiveClick={() => sendMail(row.id)}>
            {{
              default: () => '确认删除',
              trigger: () => <NButton size="small">删除</NButton>,
            }}
          </NPopconfirm>
        </NSpace>
      )
    },
  },
]

const listData = ref<Entity.User[]>([])

onMounted(() => {
  getUserList()
})
async function getUserList() {
  startLoading()
  await fetchUserPage().then((res: any) => {
    listData.value = res.data.list
    endLoading()
  })
}
function changePage(page: number, size: number) {
  window.$message.success(`分页器:${page},${size}`)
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
          <nova-icon icon="ep:plus" />
        </template>
        Add
      </NButton>
    </template>
    <n-flex justify="space-between">
      <n-flex>
        <n-form-item :show-label="false" :show-feedback="false">
          <n-input v-model:value="model.condition_1" placeholder="UserName" />
        </n-form-item>
        <n-form-item path="condition_2" :show-label="false" :show-feedback="false">
          <n-input v-model:value="model.condition_2" placeholder="Status" />
        </n-form-item>
        <n-flex class="ml-auto">
          <NButton type="primary" rouned class="px-10px" @click="getUserList">
            <template #icon>
              <nova-icon icon="ep:search" />
            </template>
          </NButton>
          <NButton type="default" class="px-10px" rounded @click="handleResetSearch">
            <template #icon>
              <nova-icon icon="icon-park-outline:redo" />
            </template>
          </NButton>
        </n-flex>
      </n-flex>
      <n-flex>
        <NButton type="primary" rouned class="px-10px" @click="getUserList">
          <template #icon>
            <nova-icon icon="ph:file-xls-bold" />
          </template>
        </NButton>
        <NButton type="success" rouned class="px-10px" @click="getUserList">
          <template #icon>
            <nova-icon icon="ph:file-csv-bold" />
          </template>
        </NButton>
        <NButton type="error" rouned class="px-10px" @click="getUserList">
          <template #icon>
            <nova-icon icon="ph:file-pdf-bold" />
          </template>
        </NButton>
        <NButton type="default" rouned class="px-10px" @click="getUserList">
          <template #icon>
            <nova-icon icon="ph:file-pdf-bold" />
          </template>
        </NButton>
      </n-flex>
    </n-flex>

    <NSpace vertical size="large" class="mt-10px">
      <n-data-table :bordered="false" :columns="columns" :data="listData" :loading="loading" />
      <n-flex justify="end">
        <Pagination :count="100" @change="changePage" />
      </n-flex>
      <TableModal v-model:visible="visible" :type="modalType" :modal-data="editData" />
    </NSpace>
  </AppMain>
</template>
