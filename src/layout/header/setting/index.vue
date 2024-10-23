<script lang="ts" setup>
    import { useThemeStore } from '@/store';
    import { ToggleTheme } from '@/views/login/component';
    const themeStore = useThemeStore();

    const active = ref(0);
    const MenuColorList = ['#041527', '#191b24', '#191a23', '#304156', '#001628', '#28333E', '#535a6c', '#383f45'];
    const changeMenuBgColor = (color: string, index: number) => {
        themeStore.toggleMenuBgColor(color);
        active.value = index;
    };

    const changePrimaryColor = (color: string) => {
        themeStore.togglePrimaryColor(color);
    };
</script>

<template>
    <n-divider title-placement="center">{{ $t('Overall_style') }}</n-divider>
    <ToggleTheme />
    <n-divider title-placement="center">{{ $t('Theme_color') }}</n-divider>
    <div class="flex justify-between">
        <n-color-picker
            v-model:value="themeStore.primaryColor"
            show-preview
            :modes="['hex']"
            :actions="['confirm']"
            @confirm="(color:any)=>changePrimaryColor(color)" />
    </div>
    <n-divider title-placement="center">{{ $t('Menu_background_color') }}</n-divider>
    <div class="flex">
        <n-space justify="center" class="w-100%" v-for="(item, index) in MenuColorList" :key="index" @click="changeMenuBgColor(item, index)">
            <div class="w-20 h-20 flex justify-center items-center mr-8" :style="{ backgroundColor: item }">
                <TheIcon icon="line-md:confirm" color="#ffffff" :size="12" v-if="active === index" />
            </div>
        </n-space>
    </div>
</template>
