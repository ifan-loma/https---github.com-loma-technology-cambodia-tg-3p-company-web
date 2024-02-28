<script lang="ts" setup>
    interface Props {
        show: boolean;
        loading?: boolean;
        handleInit?: Function;
        hidenfooter?: boolean;
    }

    interface Emits {
        (e: 'submit'): void;
        (e: 'update:show', val: boolean): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    watch(
        () => props.show,
        n => {
            if (n) {
                console.log('333333');
                props.handleInit && props.handleInit();
            }
        },
    );
</script>
<template>
    <n-modal v-model:show="show" v-bind="$attrs" size="huge" preset="card">
        <slot></slot>
        <template #footer v-if="!hidenfooter">
            <slot name="footer">
                <n-space justify="center">
                    <n-button type="success" @click="emit('submit')" :loading="loading">
                        <template #icon>
                            <TheIcon icon="ant-design:check-circle-outlined" />
                        </template>
                        {{ $t('确认') }}
                    </n-button>
                    <n-button @click="show = false" type="warning">
                        <template #icon>
                            <TheIcon icon="ion:ios-close-circle-outline" />
                        </template>
                        {{ $t('取消') }}
                    </n-button>
                </n-space>
            </slot>
        </template>
    </n-modal>
</template>
