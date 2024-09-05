<script lang="ts" setup>
    interface Props {
        src?: string;
        width?: string;
        height?: string;
    }

    withDefaults(defineProps<Props>(), {
        width: '80',
        height: '80',
    });
</script>

<template>
    <NImage v-if="src" v-bind="$attrs" :width="width" :height="height" :src="src">
        <template #placeholder>
            <n-empty :description="$t('image_loading')">
                <template #icon>
                    <TheIcon icon="ant-design:warning-outlined" :size="30"></TheIcon>
                </template>
            </n-empty>
        </template>
    </NImage>
    <n-empty v-else :description="$t('no_images')">
        <template #icon>
            <TheIcon icon="ant-design:file-image-outlined" :size="30"></TheIcon>
        </template>
    </n-empty>
</template>

<style lang="scss" scoped></style>
