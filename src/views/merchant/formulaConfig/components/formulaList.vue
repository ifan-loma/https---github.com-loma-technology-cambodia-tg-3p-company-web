<!--
 * @Author: your name
 * @Date: 2024-03-08 18:31:12
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-19 11:30:24
 * @Description: 
 * @FilePath: \kk-company-web-vue\src\views\merchantManagement\formulaConfig\components\formulaList.vue
-->

<script lang="tsx" setup>
    import { TheIcon } from '@/components/custom';
    import type { MenuOption, MenuInst } from 'naive-ui';

    const menu = ref<MenuInst>();

    const emit = defineEmits(['onQuery']);
    const props = defineProps<{
        sideMenu: { label: string; value: string }[];
        language: string;
        activeMenu: string;
    }>();

    const menuOptions = ref<MenuOption[]>([]);

    watch(
        () => props.sideMenu,
        newList => {
            if (!newList.length) return [];
            else {
                menuOptions.value =
                    newList &&
                    newList.map(menu => ({
                        label: props.language === 'zh' ? menu.label : menu.label,
                        key: menu.value,
                        // icon: () => (calculationType.iconApp ? <img src={calculationType.iconApp} class="max-w-30 h-30 pt-2" /> : null),
                    }));
            }
        },
        { immediate: true },
    );

    const handleSelect = key => {
        emit('onQuery', key);
    };
</script>
<template>
    <div class="h-560">
        <div class="flex items-center gap-16">
            <TheIcon icon="carbon:calculator"></TheIcon>
            <h4 class="text-16">{{ $t('formula_list') }}</h4>
        </div>
        <div v-if="!props.sideMenu.length" class="text-center mt-60">
            <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
        </div>
        <n-menu v-else ref="menu" :options="menuOptions" :default-value="props.activeMenu" @update:value="handleSelect" />
    </div>
</template>
