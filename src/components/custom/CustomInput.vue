<script lang="ts" setup>
    import { inputProps } from 'naive-ui';

    interface Emits {
        (e: 'update:value', val: string): void;
    }

    const emit = defineEmits<Emits>();

    const inpValue = ref<string>('');

    const attrs = useAttrs();

    const slots = useSlots();

    const { type } = attrs;

    const blur = $event => {
        if (!type || type === 'text' || type === 'textarea') {
            inpValue.value = $event.target.value.trim();
            emit('update:value', inpValue.value);
        }
    };

    const update = (value: string) => {
        inpValue.value = value;
        emit('update:value', value);
    };

    defineProps({
        ...inputProps,
    });
</script>

<template>
    <n-input v-model:value="inpValue" v-bind="$attrs" @blur="blur" @update:value="update">
        <template #[slotName]="slotProps" v-for="(slot, slotName) in slots">
            <slot :name="slotName" v-bind="slotProps" />
        </template>
    </n-input>
</template>

<style lang="scss" scoped></style>
