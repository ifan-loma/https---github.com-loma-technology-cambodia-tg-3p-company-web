
<script setup lang="ts">

    import { useThemeStore } from '~/src/store';
    import { ToggleTheme, ToggleLang, qrcode, login, changePassword } from './component';


    const activeComponent = ref(0);

    const theme = useThemeStore();

    const switchComponent = (v: any) => (activeComponent.value = v);

    const showComponent = ref<boolean>(false);

    onMounted(() => {
        setTimeout(() => (showComponent.value = true), 100);
        // showComponent.value = true;
    });
</script>

<template>
    <div class="relative w-full h-full px-16 bg-#fff login-container dark:bg-#293146" :class="theme.darkMode ? 'login-container-dark' : ''">
        <Transition name="slide-left" mode="out-in">
            <div v-show="showComponent" class="flex items-center absolute right-16 top-16 gap-12">
                <ToggleTheme class="z-1 -enter-x" />
                <ToggleLang class="z-1 -enter-x" />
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
        </Transition>
        <Transition name="slide-right" mode="out-in">
            <span v-show="showComponent" class="-enter-x app-logo xl:hidden">
                <span class="flex items-center">
                    <img src="@/assets/images/logo.png" class="w-32 mr-10" alt="logo" />
                    <n-gradient-text type="info" class="title text-#fff text-16">{{ $t('KK管理后台') }}</n-gradient-text>
                </span>
            </span>
        </Transition>

        <div class="container relative h-full py-8 mx-auto sm:px-40">
            <div class="flex h-full">
                <div class="hidden min-h-full pl-16 mr-16 xl:flex xl:flex-col xl:w-6/12">
                    <Transition name="slide-right" mode="out-in">
                        <span v-show="showComponent" class="-enter-x app-logo">
                            <span class="flex items-center">
                                <img src="@/assets/images/logo.png" class="w-48 mr-10" alt="logo" />
                                <n-gradient-text type="info" class="title text-#fff text-24">{{ $t('KK管理后台') }}</n-gradient-text>
                            </span>
                        </span>
                    </Transition>
                    <Transition name="slide-right" mode="out-in">
                        <div v-show="showComponent" class="my-auto">
                            <img alt="title" src="@/assets/svg/login-box-bg.svg" class="w-1/2 -mt-48 -enter-x" />
                        </div>
                    </Transition>
                </div>
                <div class="flex w-full h-full py-20 xl:h-auto xl:py-0 xl:my-0 xl:w-6/12">
                    <Transition name="slide-left" mode="out-in">
                        <div
                            v-show="showComponent"
                            :class="`login-form`"
                            class="relative !w-450 px-20 py-32 mx-auto my-auto rounded-md xl:ml-48 xl:bg-transparent sm:px-32 xl:p-16 xl:shadow-none sm:w-3/4 lg:w-2/4 xl:w-auto -enter-x !rounded-8">
                            <Transition name="slide-left" mode="out-in">
                                <component :is="activeComponent === 1 ? qrcode : login" @switchComponent="switchComponent" />
                            </Transition>
                        </div>
                    </Transition>
                </div>
            </div>
        </div>
        <changePassword />
    </div>
</template>
<style lang="scss" scoped>
    .slide-left-enter-active,
    .slide-left-leave-active,
    .slide-right-enter-active,
    .slide-right-leave-active {
        transition: all 0.5s ease-out;
    }

    .slide-left-enter-from,
    .slide-left-leave-to {
        opacity: 0;
        transform: translateX(60px);
    }
    .slide-right-enter-from,
    .slide-right-leave-to {
        opacity: 0;
        transform: translateX(-60px);
    }
    .login-container {
        min-height: 100%;
        overflow: hidden;
        @media (max-width: 1280px) {
            background-color: #293146;
        }
        &::before {
            content: '';
            z-index: 0;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            margin-left: -48%;
            background-image: url('@/assets/svg/login-bg.svg');
            background-repeat: no-repeat;
            background-position: 100%;
            background-size: auto 100%;

            @media (max-width: 1280px) {
                display: none;
            }
        }
        .app-logo {
            position: absolute;
            top: 22px;
            height: 30px;
        }
        .container {
            .app-logo {
                display: flex;
                width: 60%;
                height: 80px;
            }
        }
        .login-form {
            background-color: #fff;
        }
    }
    .login-container-dark {
        &::before {
            background-image: url('@/assets/svg/login-bg-dark.svg');
        }
        .login-form {
            background: transparent !important;
        }
    }
    .app-logo {
        transition: all 0.2s ease;
        padding-left: 7px;
        cursor: pointer;
        .title {
            transition: all 0.5s;
            font-weight: 700;
            line-height: normal;
        }
    }
</style>
