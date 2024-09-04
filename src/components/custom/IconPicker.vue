<script lang="ts" setup>
    import iconsData from '@/utils/common/icons';

    import { usePagination } from '@/hooks';

    interface Props {
        value: string;
    }

    const props = defineProps<Props>();

    const emit = defineEmits(['change', 'update:value']);

    const currentList = ref(iconsData.icons);

    const { getPaginationList, setCurrentPage } = usePagination(currentList, 52);

    const pagination = reactive({
        page: 1,
        pageSize: 52,
        showSizePicker: true,
        itemCount: currentList.value.length,
        onUpdatePage: (page: number) => {
            pagination.page = page;
            setCurrentPage(page);
        },
    });

    const iconValue = computed({
        get() {
            return props.value;
        },
        set(val: string) {
            emit('update:value', val);
            emit('change', val);
        },
    });

    const handleSearchChange = (value: string) => {
        if (!value) {
            setCurrentPage(1);
            currentList.value = iconsData.icons;
            return;
        }
        currentList.value = iconsData.icons.filter(item => item.includes(value));
    };

    const debounceHandleSearchChange = useDebounceFn(handleSearchChange, 100);

    const selectIcon = (name: string) => (iconValue.value = name);
</script>

<template>
    <n-popover trigger="click" placement="bottom-start">
        <template #trigger>
            <n-input v-model:value="iconValue" :placeholder="$t('please_select_an')">
                <template #prefix v-if="iconValue">
                    <TheIcon color="#333639" :icon="`ant-design:${iconValue}`" :size="18" />
                </template>
                <template #suffix>
                    <TheIcon icon="ant-design:appstore-outlined" :size="18" />
                </template>
            </n-input>
        </template>
        <n-input :placeholder="$t('please_enter_the_icon')" size="small" @update:value="debounceHandleSearchChange">
            <template #prefix>
                <TheIcon :size="20" class="cursor-pointer" icon="ant-design:search-outlined" />
            </template>
        </n-input>
        <div class="h-120 w-410">
            <n-grid :cols="13">
                <n-grid-item class="h-30 f-c-c" v-for="item in getPaginationList" :key="item" @click="selectIcon(item)">
                    <TheIcon :size="20" class="cursor-pointer" :icon="`ant-design:${item}`" />
                </n-grid-item>
            </n-grid>
        </div>
        <Custompagination size="small" simple :pagination="pagination" />
    </n-popover>
</template>

<style lang="scss" scoped></style>
