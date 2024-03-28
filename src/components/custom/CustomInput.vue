<script lang="ts" setup>
    import { inputProps } from 'naive-ui';

    interface props {
        value: string;
    }

    interface Emits {
        (e: 'update:value', val: string): void;
        (e: 'blur'): void;
    }

    const emit = defineEmits<Emits>();

    const props = defineProps({
        ...inputProps,
    });

    const inpValue = computed<string>({
        get() {
            return props.value as string;
        },
        set(val: string) {
            emit('update:value', val);
        },
    });

    const slots = useSlots();

    const blur = $event => {
        if (props.type === 'text' || props.type === 'textarea') {
            inpValue.value = $event.target.value.trim();
            emit('blur');
        }
    };
</script>

<template>
    <n-input v-bind="props" v-model:value="inpValue" @blur="blur" clearable>
        <template #[slotName] v-for="(slot, slotName) in slots">
            <slot :name="slotName" />
        </template>
    </n-input>
</template>

<style lang="scss" scoped></style>
