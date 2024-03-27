<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: your name
 * @LastEditTime: 2024-03-26 16:21:28
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\login\index.vue
-->
<script setup lang="ts">
    import bgImg from '@/assets/images/login_bg.webp';

    import { ToggleLang, changePassword, login, qrcode } from './component';

    const activeComponent = ref(0);

    const switchComponent = (v: any) => (activeComponent.value = v);
</script>

<template>
    <AppPage class="bg-cover" :style="{ backgroundImage: `url(${bgImg})` }">
        <ToggleLang />
        <div class="m-auto p-15 f-c-c min-w-345 rounded-10 card-shadow bg-white bg-opacity-60">
            <div class="w-380 hidden md:block px-20 py-35">
                <img src="@/assets/images/login_banner.webp" w-full alt="login_banner" />
            </div>
            <div class="flex-col px-20 py-35">
                <h5 class="f-c-c text-24 font-normal color-#6a6a6a mb-20">
                    <img src="@/assets/images/logo.png" class="h-50 mr-10" alt="logo" />
                    <n-gradient-text type="success" :size="36">{{ $t('KK商户后台') }}</n-gradient-text>
                </h5>
                <div class="w-300">
                    <Transition name="fade" mode="out-in">
                        <component :is="activeComponent === 1 ? qrcode : login" @switchComponent="switchComponent" />
                    </Transition>
                </div>
            </div>
        </div>
        <changePassword />
    </AppPage>
</template>
