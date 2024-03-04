<script lang="ts" setup>
    const router = useRouter();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <div>活动列表 Activity List</div>
        <div class="flex">
            <n-button type="primary" class="flex mt-8" @click="router.push('./FoundingActivities')">创建活动 Funding Activities</n-button>
        </div>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
