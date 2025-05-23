<script setup lang="ts">
import { Login, Register, ResetPwd } from './components'

  type IformType = 'login' | 'register' | 'resetPwd'
const formType: Ref<IformType> = ref('login')
const formComponets = {
  login: Login,
  register: Register,
  resetPwd: ResetPwd,
}
</script>

<template>
  <n-el class="bg-[url(@/assets/login/bg.png)] w-100% h-100vh overflow-hidden flex justify-center items-center bg-cover">
    <div class="fixed top-40px right-40px text-lg">
      <DarkModeSwitch />
    </div>
    <div class="w-450px   bg-#ffffff p-25px rounded-20px" style="background: var(--card-color);box-shadow: var(--box-shadow-1);">
      <div class="w-100% flex justify-between items-center mb-25px">
        <div>
          <n-image src="/logo.png" preview-disabled width="83px" height="50px" />
        </div>
        <div> <LangsSwitch /></div>
      </div>
      <div class="w-full flex flex-col items-center">
        <transition
          name="fade-slide"
          mode="out-in"
        >
          <component
            :is="formComponets[formType]"
            v-model="formType"
            class="w-100%"
          />
        </transition>
      </div>
    </div>
  </n-el>
</template>
