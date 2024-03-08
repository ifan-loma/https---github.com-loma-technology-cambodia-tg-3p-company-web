<script lang="ts" setup>
    const router = useRouter();
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <div>财务线下出款 Finance Offline Disbursements</div>
        <div class="flex">
            <n-button type="primary" class="flex mt-8" @click="router.push('./FinancialDisbursementRecords')">查看详情 Check The Details</n-button>
        </div>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
