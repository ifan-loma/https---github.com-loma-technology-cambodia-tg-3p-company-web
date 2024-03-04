<template>
    <div :style="{ height: '500px', marginTop: '20px' }" ref="childRef">
        {{ text }}
    </div>
</template>

<script setup lang="ts">
    const { text, childRef } = defineProps(['text', 'childRef']);
</script>
