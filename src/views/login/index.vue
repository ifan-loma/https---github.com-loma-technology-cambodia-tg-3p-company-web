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

    import { ToggleLang, qrcode, login, changePassword } from './component';

    const activeComponent = ref(0);

    const switchComponent = (v: any) => (activeComponent.value = v);
</script>

<template>
    <AppPage class="bg-cover" :style="{ backgroundImage: `url(${bgImg})` }">
        <ToggleLang />
        <div class="flex w-full h-full">
            <div class="login-banner justify-center flex justify-center items-center w-full">
                <img src="@/assets/images/login_banner.svg" alt="login_banner" />
            </div>
            <div class="login-form flex-col px-20 py-35 flex justify-center items-center">
                <div class="bg-#fff p-30 rounded-10 shadow-2xl box-border">
                    <h5 class="f-c-c text-24 color-#6a6a6a mb-10 flex flex-col gap-4">
                        <img src="@/assets/images/logo.png" class="h-50 mr-10" alt="logo" />
                        <n-gradient-text type="success" font-extrabold italic font-sans :size="36">{{ $t('KK商户后台') }}</n-gradient-text>
                    </h5>
                    <div class="w-full flex justify-center items-center">
                        <div class="w-350">
                            <Transition name="fade" mode="out-in">
                                <component :is="activeComponent === 1 ? qrcode : login" @switchComponent="switchComponent" />
                            </Transition>
                        </div>
                    </div>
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
