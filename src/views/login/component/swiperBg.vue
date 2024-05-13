<script lang="ts" setup>
    import bgImg1 from '@/assets/images/login_bg1.png';
    import bgImg2 from '@/assets/images/login_bg2.png';
    import bgImg3 from '@/assets/images/login_bg3.png';

    const imgs = ref([bgImg1, bgImg2, bgImg3]);
</script>

<template>
    <n-carousel key="fade" class="absolute w-full h-full left-0 top-0 z-0 pointer-events-none" effect="fade" autoplay>
        <n-carousel-item v-for="bgImg in imgs" :key="bgImg">
            <img class="w-full h-full" :src="bgImg" />
        </n-carousel-item>
    </n-carousel>
</template>

<style lang="scss" scoped></style>
