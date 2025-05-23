<script setup lang="ts">
import codeImage from '@/assets/login/codeImage.png'
import { useAuthStore } from '@/store'
import { local } from '@/utils'
import type { FormInst } from 'naive-ui'

const authStore = useAuthStore()
const { t } = useI18n()

const passwordType = ref(false)

const formValue = ref({
  userName: 'super',
  password: '123456',
  verificationCode: '',
})
const isRemember = ref(false)
const isLoading = ref(false)

const formRef = ref<FormInst | null>(null)
const rules = computed(() => {
  return {
    userName: {
      required: true,
      trigger: 'blur',
      message: t('Please_enter_your_username'),
    },
    password: {
      required: true,
      trigger: 'blur',
      message: t('Please_enter_your_password'),
    },
    verificationCode: {
      required: true,
      trigger: 'blur',
      message: t('Please_enter_the_verification_code'),
    },
  }
})

function handleLogin() {
  formRef.value?.validate(async (errors) => {
    if (errors)
      return

    isLoading.value = true
    const { userName, password, verificationCode } = formValue.value

    await authStore.login(userName, password, verificationCode)
    isLoading.value = false
  })
}
onMounted(() => {
  checkUserAccount()
})
function checkUserAccount() {
  const loginAccount = local.get('loginAccount')
  if (!loginAccount)
    return

  formValue.value = loginAccount
  isRemember.value = true
}
</script>

<template>
  <div>
    <n-form ref="formRef" :rules="rules" :model="formValue">
      <n-form-item path="userName" :label="$t('userName')">
        <n-input v-model:value="formValue.userName" :placeholder="$t('Please_enter_your_username')">
          <template #prefix>
            <nova-icon icon="line-md:account" color="#8C8C8C" :size="22" />
          </template>
        </n-input>
      </n-form-item>
      <n-form-item path="password" :label="$t('Password')">
        <n-input
          v-model:value="formValue.password"
          :type="passwordType ? 'text' : 'password'"
          :placeholder="$t('Please_enter_your_password')"
        >
          <template #prefix>
            <nova-icon icon="mynaui:lock-password" color="#8C8C8C" :size="22" />
          </template>
          <template #suffix>
            <nova-icon
              v-if="passwordType"
              icon="line-md:watch-loop"
              color="#8C8C8C"
              :size="22"
              class="cursor-pointer"
              @click="passwordType = !passwordType"
            />
            <nova-icon
              v-else
              icon="line-md:watch-off"
              color="#8C8C8C"
              :size="22"
              class="cursor-pointer"
              @click="passwordType = !passwordType"
            />
          </template>
        </n-input>
      </n-form-item>
      <n-form-item path="verificationCode" :label="$t('Verification_Code')">
        <div class="flex">
          <n-input
            v-model:value="formValue.verificationCode"
            class="mr-10px w-227px!"
            :placeholder="$t('Please_enter_the_verification_code')"
          >
            <template #prefix>
              <nova-icon icon="ic:outline-privacy-tip" color="#8C8C8C" :size="22" />
            </template>
          </n-input>
          <div class="w-163px h-34px border-1 border-solid border-#ccc rounded-3px overflow-hidden flex">
            <n-image :src="codeImage" preview-disabled width="163px" />
          </div>
        </div>
      </n-form-item>
      <n-space vertical :size="20" class="mt-25px">
        <n-button block type="primary" size="large" :loading="isLoading" :disabled="isLoading" @click="handleLogin">
          {{ $t('login') }}
        </n-button>
      </n-space>
    </n-form>
  </div>
</template>
