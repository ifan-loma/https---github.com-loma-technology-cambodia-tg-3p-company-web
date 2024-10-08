<script lang="ts" setup>
    import { useThemeStore } from '@/store';
    import { ToggleTheme } from '@/views/login/component';
    const themeStore = useThemeStore();

    const active = ref(0);
    const MenuColorList = ['#041527', '#722ed1', '#eb2f96', '#f5222d', '#fa541c', '#13c2c2', '#52c41a'];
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
        <n-color-picker show-preview :actions="['confirm']" @confirm="(color:any)=>changePrimaryColor(color)" />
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

<style lang="scss" scoped>
    .border-class-active {
        border: 1px solid #0b79ee;
    }
</style>
