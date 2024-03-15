<!--
 * @Author: your name
 * @Date: 2024-03-07 10:19:48
 * @LastEditors: your name
 * @LastEditTime: 2024-03-07 17:47:33
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\threeTierAgency\agentDetails\index.vue
-->
<script lang="ts" setup></script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-descriptions title="基本信息" bordered :column="4" label-align="left" label-placement="left">
            <n-descriptions-item :label="$t('会员账号')">Nikon</n-descriptions-item>
            <n-descriptions-item :label="$t('创建时间')">2023-12-07 12:28:24</n-descriptions-item>
            <n-descriptions-item :label="$t('代理级别')">区域代理</n-descriptions-item>
            <n-descriptions-item :label="$t('上级代理')">KK001</n-descriptions-item>
            <n-descriptions-item :label="$t('所属总代')">K001</n-descriptions-item>
            <n-descriptions-item :label="$t('团队玩家')">12</n-descriptions-item>
            <n-descriptions-item :label="$t('全线佣金分成比')">10%（总代）</n-descriptions-item>
            <n-descriptions-item :label="$t('账号状态')">正常</n-descriptions-item>
        </n-descriptions>
    </CommonPage>
</template>

<style lang="scss" scoped></style>
