<script lang="tsx" setup>
    import { useLoading, useCustomForm, useParams } from '@/hooks';
    import type { FormRules, FormItemRule, DialogReactive } from 'naive-ui';

    const { t } = useI18n();

    const { loading, setLoading } = useLoading();

    const { formRef, submit, validate, restoreValidation } = useCustomForm();

    const PARAMS: Request_API.Fund = {
        id: null,
        account: '',
        name: '',
        vipLevel: '',
        balance: null,
        adjustmentType: null,
        adjustedAmount: null,
        codingMultiplier: null,
        reason: '',
        attachment: '',
        activityId: '',
        demandFlow: null,
    };
    const ADJUSTMENT_TYPE = [
        {
            value: 0,
            label: t('会员活动'),
        },
        {
            value: 1,
            label: t('会员反水'),
        },
        {
            value: 2,
            label: t('会员存款(后台)'),
        },
        {
            value: 3,
            label: t('会员VIP福利'),
        },
        {
            value: 4,
            label: t('其他调整'),
        },
    ];
    const { params, initParams } = useParams<Request_API.Fund>(PARAMS);

    const validateRequired = (rule: FormItemRule, value: string | number): boolean => {
        if (params.value.adjustmentType === 0) {
            return !!value;
        } else {
            return true;
        }
    };
    const rules: FormRules = {
        account: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('会员账号不能为空'),
            },
        ],
        adjustmentType: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'change'],
                message: t('调整类型不能为空'),
            },
        ],
        adjustedAmount: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('调整金额不能为空'),
            },
        ],
        codingMultiplier: [
            {
                type: 'number',
                required: true,
                trigger: ['blur', 'input'],
                message: t('打码倍数不能为空'),
            },
        ],
        reason: [
            {
                required: true,
                trigger: ['blur', 'input'],
                message: t('申请原因不能为空'),
            },
        ],
        activityId: [
            {
                // required: true,
                trigger: ['blur', 'input'],
                message: t('活动ID不能为空'),
                validator: validateRequired,
            },
        ],
        demandFlow: [
            {
                // required: true,
                trigger: ['blur', 'input'],
                message: t('需求流水不能为空'),
                validator: validateRequired,
            },
        ],
    };

    const showModal = ref<boolean>(false);

    const postData = async () => {
        const dialog = window.$dialog?.info({
            title: t('提示'),
            content: t('您确认要对该用户执行加额操作吗') + '?',
            positiveText: t('确定'),
            negativeText: t('取消'),
            onPositiveClick: async () => {
                dialog.loading = true;
                try {
                    setLoading(true);
                } finally {
                    dialog.loading = false;
                    setLoading(false);
                    showModal.value = true;
                }
            },
        }) as DialogReactive;
        console.log(params);
    };
    const handleInitParams = () => {
        initParams();
        restoreValidation();
    };
    const closeModal = () => {
        showModal.value = false;
    };
</script>

<template>
    <CommonPage>
        <n-spin :show="loading">
            <div class="flex justify-center">
                <div class="w-600">
                    <n-space class="border border-gray border-solid p-10 mt-32 bg-gray">
                        <n-text>{{ $t('会员人工添加额度申请') }}</n-text>
                    </n-space>
                    <div class="border border-t-none border-gray border-solid p-10">
                        <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData">
                            <n-form-item :label="$t('会员账号')" path="account">
                                <n-input v-model:value="params.account" :placeholder="$t('请输入')" />
                            </n-form-item>
                            <n-form-item :label="$t('会员姓名')" path="name">
                                <n-input v-model:value="params.name" :placeholder="$t('请输入')" />
                            </n-form-item>
                            <n-form-item :label="$t('会员VIP等级')" path="vipLevel">
                                <n-input v-model:value="params.vipLevel" :placeholder="$t('请输入')" />
                            </n-form-item>
                            <n-form-item :label="$t('账号余额')" path="balance">
                                <n-input-number class="w-100%" v-model:value="params.balance" :min="0" :showButton="false" :precision="2" />
                                <span class="ml-10">{{ $t('元') }}</span>
                                <n-button type="info" @click="validate" class="ml-20">
                                    <template #icon>
                                        <TheIcon icon="ant-design:search-outlined" :size="16" />
                                    </template>
                                    {{ $t('查询') }}
                                </n-button>
                            </n-form-item>
                            <n-form-item :label="$t('调整类型')" path="adjustmentType">
                                <n-select v-model:value="params.adjustmentType" :options="ADJUSTMENT_TYPE" placeholder="请选择" />
                            </n-form-item>
                            <n-form-item :label="$t('活动ID')" path="activityId" v-show="params.adjustmentType === 0" :required="true">
                                <n-input v-model:value="params.activityId" :placeholder="$t('请输入')" />
                            </n-form-item>
                            <n-form-item :label="$t('需求流水')" path="demandFlow" v-show="params.adjustmentType === 0" :required="true">
                                <n-input-number class="w-100%" v-model:value="params.demandFlow" :min="0" :showButton="false" :precision="0" />
                            </n-form-item>
                            <n-form-item :label="$t('调整金额')" path="adjustedAmount">
                                <n-input-number class="w-100%" v-model:value="params.adjustedAmount" :min="0" :showButton="false" :precision="2" />
                                <span class="ml-10">{{ $t('元') }}</span>
                            </n-form-item>
                            <n-form-item :label="$t('打码倍数')" path="codingMultiplier">
                                <n-input-number class="w-100%" v-model:value="params.codingMultiplier" :min="0" :showButton="false" :precision="2" />
                            </n-form-item>

                            <n-form-item :label="$t('申请原因')" path="reason">
                                <n-input
                                    type="textarea"
                                    v-model:value="params.reason"
                                    :maxlength="50"
                                    :placeholder="$t('50字以内')"
                                    :autosize="{
                                        minRows: 4,
                                        maxRows: 6,
                                    }"
                                    show-count />
                            </n-form-item>
                            <n-form-item :label="$t('上传附件')" path="attachment">
                                <Customupload v-model:src="params.attachment" :showPreview="true" @finish="validate" />
                            </n-form-item>
                        </CustomForm>
                        <div class="text-center mt-32">
                            <n-space justify="center">
                                <n-button type="success" @click="submit" :loading="loading">
                                    <template #icon>
                                        <TheIcon icon="ant-design:check-circle-outlined" />
                                    </template>
                                    {{ $t('保存') }}
                                </n-button>
                                <n-button @click="handleInitParams" type="warning">
                                    <template #icon>
                                        <TheIcon icon="ion:ios-close-circle-outline" />
                                    </template>
                                    {{ $t('重置') }}
                                </n-button>
                            </n-space>
                        </div>
                    </div>
                </div>
            </div>
        </n-spin>
        <n-modal v-model:show="showModal" :mask-closable="false">
            <n-card style="width: 600px" :bordered="false" size="huge" role="dialog" aria-modal="true">
                <div class="flex flex-col text-center">
                    <n-text class="p-10 mt-10" :size="36">{{ t('添加额度申请提交成功') }}</n-text>
                    <n-text class="p-10 mt-10">{{ t('订单号') }}:{{ 'r20210406102064397' }}{{ t('等待审核结果') }}</n-text>
                </div>
                <template #footer>
                    <n-space justify="center">
                        <n-button type="success" @click="closeModal" :loading="loading">
                            <template #icon>
                                <TheIcon icon="ant-design:check-circle-outlined" />
                            </template>
                            {{ $t('返回') }}
                        </n-button>
                    </n-space>
                </template>
            </n-card>
        </n-modal>
    </CommonPage>
</template>
