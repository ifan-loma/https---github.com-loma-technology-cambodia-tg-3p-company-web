<!--
 * @Author: your name
 * @Date: 2024-03-08 18:31:12
 * @LastEditors: Disha
 * @LastEditTime: 2024-07-19 11:30:24
 * @Description: 
 * @FilePath: \kk-company-web-vue\src\views\merchantManagement\gameConfig\components\gameList.vue
-->

<script lang="tsx" setup>
    import { TheIcon } from '@/components/custom';
    import type { MenuOption, MenuInst } from 'naive-ui';

    const menu = ref<MenuInst>();

    const emit = defineEmits(['onQuery']);
    const props = defineProps<{
        gameVenueList: Request_API.GameVenue[];
        language: string;
        gameVenueId: string;
    }>();

    const menuOptions = ref<MenuOption[]>([]);

    watch(
        () => props.gameVenueList,
        newList => {
            if (!newList.length) return [];
            else {
                menuOptions.value =
                    newList &&
                    newList.map(game => ({
                        label: props.language === 'zh' ? game.gameVenueNameCn : game.gameVenueNameEn,
                        key: game.gameVenueId?.toString(),
                        icon: () => (game.gameImgApp ? <img src={game.gameImgApp} class="max-w-30 h-30 pt-2" /> : null),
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
        <n-space>
            <TheIcon icon="carbon:game-wireless"></TheIcon>
            {{ $t('游戏列表') }}
        </n-space>
        <div v-if="!props.gameVenueList.length" class="text-center mt-60">
            <TheIcon icon="svg-spinners:bars-scale" :size="50" color="green"></TheIcon>
        </div>
        <n-menu v-else ref="menu" :options="menuOptions" @update:value="handleSelect" />
    </div>
</template>
