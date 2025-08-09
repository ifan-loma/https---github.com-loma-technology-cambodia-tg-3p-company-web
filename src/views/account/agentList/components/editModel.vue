<script lang="ts" setup>
import { useCustomModal, useParams } from '@/hooks'
import { generatePassword } from '@/utils'

const props = defineProps<{
  show: boolean
  curItemdetail: any
}>()
const emit = defineEmits<{
  (e: 'update:show', val: boolean): void
  (e: 'getData'): void
}>()
const { t } = useI18n()
const PARAMS = {
  id: undefined,
  account: '', // 代理账号
  name: '', // 代理名称
}
const { title, showModal } = useCustomModal(props, emit, {
  title: [t('addAgent'), t('editAgent')],
})

const { params, initParams } = useParams<any>(PARAMS)

const rules = reactive({
  account: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
})

function handleRandomPassword() {
  params.value.password = generatePassword(10)
}

watch(
  () => showModal.value,
  (n) => {
    if (n) {
      initParams()
    }
  },
)
</script>

<template>
  <n-drawer v-model:show="showModal" width="70%" placement="right" :mask-closable="false">
    <n-drawer-content :title="title" closable>
      <n-form ref="formRef" :model="params" :rules="rules">
        <n-form-item :label="t('agent.account')" path="account">
          <n-input v-model:value="params.account" />
        </n-form-item>
        <n-form-item :label="t('agent.name')" path="name">
          <n-input v-model:value="params.name" />
        </n-form-item>
        <n-form-item :label="t('agent.password')" path="password">
          <n-input-group>
            <n-input v-model:value="params.password" />
            <n-button type="primary" ghost @click="handleRandomPassword">
              随机生成
            </n-button>
          </n-input-group>
        </n-form-item>
      </n-form>
    </n-drawer-content>
  </n-drawer>
</template>
