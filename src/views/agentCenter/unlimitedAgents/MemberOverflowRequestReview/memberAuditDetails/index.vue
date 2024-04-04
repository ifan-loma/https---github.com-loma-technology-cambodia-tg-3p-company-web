<!--
 * @Author: your name
 * @Date: 2024-04-04 09:03:18
 * @LastEditors: your name
 * @LastEditTime: 2024-04-04 15:15:05
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\views\agentCenter\unlimitedAgents\MemberOverflowRequestReview\memberAuditDetails\index.vue
-->
<script lang="tsx" setup>
    import { audit } from '../components';
    const { t } = useI18n();
    const router = useRouter();
    const route = useRoute();
    console.log(route.query);

    //审核
    const auditShow = ref(false);
    const propDatas = ref({
        id: 0,
        title: '',
        auditStatus: '',
    });
    const authHandle = (type: string) => {
        propDatas.value.title = type;
        auditShow.value = true;
    };

    //获取审核详情
    const getDetails = () => {};

    onMounted(() => {
        getDetails();
    });
</script>

<template>
    <CommonPage class="cus-scroll-y wh-full p-15 flex-col">
        <n-descriptions>
            <template #header>
                <n-space justify="space-between" align="center">
                    <n-h3 class="font-bold m-0">{{ t('会员溢出审核详情') }}</n-h3>
                    <n-space>
                        <n-button type="default" @click="router.go(-1)">
                            <template #icon>
                                <TheIcon icon="ant-design:arrow-left-outlined" />
                            </template>
                            {{ $t('取消') }}
                        </n-button>
                        <n-space v-if="route.query.type === 'audit'">
                            <n-button type="success" @click="authHandle($t('审核通过'))">
                                <template #icon>
                                    <TheIcon icon="ant-design:audit-outlined" />
                                </template>
                                {{ $t('审核通过') }}
                            </n-button>
                            <n-button type="error" @click="authHandle($t('审核拒绝'))" v-if="route.query.type === 'audit'">
                                <template #icon>
                                    <TheIcon icon="ant-design:audit-outlined" />
                                </template>
                                {{ $t('审核拒绝') }}
                            </n-button>
                        </n-space>
                    </n-space>
                </n-space>
            </template>
        </n-descriptions>
        <n-descriptions :title="$t('代理账号信息')" bordered :column="6" label-align="center">
            <n-descriptions-item :label="$t('代理账号')">
                <span class="flex justify-center">苹果</span>
            </n-descriptions-item>
            <n-descriptions-item :label="$t('上级代理')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('注册时间')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('注册端')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('上次登录时间')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('备注信息')"><span class="flex justify-center">苹果</span></n-descriptions-item>
        </n-descriptions>
        <n-divider />
        <n-descriptions :title="$t('溢出会员信息')" bordered :column="6" label-align="center">
            <n-descriptions-item :label="$t('会员账号')">
                <span class="flex justify-center">苹果</span>
            </n-descriptions-item>
            <n-descriptions-item :label="$t('VIP等级')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('注册时间')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('注册端')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('上次登录时间')"><span class="flex justify-center">苹果</span></n-descriptions-item>
            <n-descriptions-item :label="$t('备注信息')"><span class="flex justify-center">苹果</span></n-descriptions-item>
        </n-descriptions>
        <n-divider />

        <n-descriptions :title="$t('申请信息')" label-placement="left">
            <n-descriptions-item :label="$t('溢出会员')">daixia123</n-descriptions-item>
            <n-descriptions-item :label="$t('上级代理')">Admin</n-descriptions-item>
            <n-descriptions-item :label="$t('推广链接')">http://www.baidu.com</n-descriptions-item>
            <n-descriptions-item :label="$t('推广设备')" :span="1">IOS</n-descriptions-item>
            <n-descriptions-item :label="$t('申请理由')" :span="2">我人多</n-descriptions-item>
            <n-descriptions-item :label="$t('申请附图')" :span="3">123</n-descriptions-item>
        </n-descriptions>
        <n-divider />
        <n-descriptions :title="$t('审核信息')" label-placement="left">
            <n-descriptions-item :label="$t('审核人')">daixia123</n-descriptions-item>
            <n-descriptions-item :label="$t('审核时间')">Admin</n-descriptions-item>
            <n-descriptions-item :label="$t('备注')">http://www.baidu.com</n-descriptions-item>
            <n-descriptions-item :label="$t('审核状态')" :span="1">IOS</n-descriptions-item>
        </n-descriptions>
        <audit v-model:show="auditShow" :id="propDatas.id" :auditStatus="propDatas.auditStatus" :title="propDatas.title" />
    </CommonPage>
</template>
