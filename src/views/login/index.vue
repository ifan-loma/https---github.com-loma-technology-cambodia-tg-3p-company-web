<!--
 * @Author: your name
 * @Date: 2024-03-04 14:04:07
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:57:27
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\login\index.vue
-->

<script setup lang="ts">
    import { ToggleTheme, ToggleLang, qrcode, login, changePassword, swiperBg } from './component';

    const activeComponent = ref(0);

    const switchComponent = (v: any) => (activeComponent.value = v);
</script>

<template>
    <AppPage class="bg-cover">
        <swiperBg />
        <ToggleLang class="z-1" />
        <div class="absolute right-90 top-16 overflow-hidden z-1">
            <ToggleTheme />
        </div>
        <div class="m-auto p-15 f-c-c min-w-345 rounded-10 card-shadow bg-white bg-opacity-60 h-500 z-1">
            <div class="w-444 hidden md:block px-20">
                <img class="w-100%" src="@/assets/images/login_banner.svg" alt="login_banner" />
            </div>
            <div class="flex-col px-50 w-444">
                <h5 class="f-c-c text-24 font-normal color-#6a6a6a mb-20">
                    <img src="@/assets/images/logo.png" class="h-40 mr-10" alt="logo" />
                    <n-gradient-text type="info" :size="32">{{ $t('KK管理后台') }}</n-gradient-text>
                </h5>
                <div>
                    <Transition name="fade" mode="out-in">
                        <component :is="activeComponent === 1 ? qrcode : login" @switchComponent="switchComponent" />
                    </Transition>
                </div>
            </div>
        </div>
        <changePassword />
    </AppPage>
</template>
<style lang="scss" scoped>
    .login-banner {
        flex: 2;
        img {
            width: 60%;
        }
    }
    .login-form {
        flex: 2;
    }
    @media (max-width: 960px) {
        .login-banner {
            display: none;
        }
    }
</style>
