<script lang="ts" setup>
import { useCustomModal, useParams } from '@/hooks'
import { generatePassword } from '@/utils'

const props = defineProps<{
  show: boolean
  curItemdetail: any
}>()
const emit = defineEmits<{
  (e: 'update:show', val: boolean): void
  (e: 'getData'): void
}>()
const { t } = useI18n()
const PARAMS = {
  id: undefined,
  account: '', // 代理账号
  name: '', // 代理名称
  password: '', // 密码
  currency: null, // 货币
  phoneCode: null, // 手机区号 (Phone Area Code)
  phoneNumber: null, // 手机号 (Phone Number)
  commissionType: 1, // 佣金类型
  commissions: [
    {
      gameName: t('baccarat'),
      commission: null,
    },
    {
      gameName: t('dragonTiger'),
      commission: null,
    },
    {
      gameName: t('bullBull'),
      commission: null,
    },
  ], // 佣金
  rebateType: 1, // 返点类型
  rebates: [
    {
      gameName: t('baccarat'),
      rebate: null,
    },
    {
      gameName: t('dragonTiger'),
      rebate: null,
    },
    {
      gameName: t('bullBull'),
      rebate: null,
    },
  ], // 返点

}
const { title, showModal } = useCustomModal(props, emit, {
  title: [t('addAgent'), t('editAgent')],
})

const { params, initParams } = useParams<any>(PARAMS)

const rules = {
  account: [{ required: true, message: '请输入账号', trigger: ['blur', 'input'] }],
  name: [{ required: true, message: '请输入姓名', trigger: ['blur', 'input'] }],
  password: [{ required: true, message: '请输入密码', trigger: ['blur', 'input'] }],
  phoneCode: [{ required: true, message: '请输入手机区号', trigger: ['blur', 'change'] }],
  phoneNumber: [{ type: 'integer', required: true, message: '请输入手机号', trigger: ['blur', 'input'] }],
  currency: [{ required: true, message: '请选择货币', trigger: ['blur', 'change'] }],
}

function handleRandomPassword() {
  params.value.password = generatePassword(10)
}

const currencyOptions = ref([
  {
    label: 'USD',
    value: 'USD',
  },
  {
    label: 'CNY',
    value: 'CNY',
  },
])
const countryList = ref([
  {
    label: '中国',
    value: '86',
  },
  {
    label: '美国',
    value: '1',
  },
])

function renderLabel(option: any) {
  return `${option.label} (${option.value})`
}

function handleCommissionTypeChange() {
  if (params.value.commissionType === 1) {
    params.value.commissions = [{
      gameName: t('baccarat'),
      commission: null,
    }, {
      gameName: t('dragonTiger'),
      commission: null,
    }, {
      gameName: t('bullBull'),
      commission: null,
    }]
  }
  else {
    params.value.commissions = [{
      gameName: t('agent.allGame'),
      commission: null,
    }]
  }
}

function handleRebateTypeChange() {
  if (params.value.rebateType === 1) {
    params.value.rebates = [{
      gameName: t('baccarat'),
      rebate: null,
    }, {
      gameName: t('dragonTiger'),
      rebate: null,
    }, {
      gameName: t('bullBull'),
      rebate: null,
    }]
  }
  else {
    params.value.rebates = [{
      gameName: t('agent.allGame'),
      rebate: null,
    }]
  }
}

watch(
  () => showModal.value,
  (n) => {
    if (n) {
      initParams()
    }
  },
)
</script>

<template>
  <n-drawer v-model:show="showModal" width="1000" placement="right" :mask-closable="false">
    <n-drawer-content :title="title" closable>
      <n-form ref="formRef" :model="params" :rules="rules as any">
        <n-grid cols="3" x-gap="15">
          <n-form-item-gi :label="t('agent.account')" path="account">
            <n-input v-model:value="params.account" />
          </n-form-item-gi>
          <n-form-item-gi :label="t('agent.name')" path="name">
            <n-input v-model:value="params.name" />
          </n-form-item-gi>
          <n-form-item-gi :label="t('agent.password')" path="password">
            <n-input-group>
              <n-input v-model:value="params.password" />
              <n-button type="primary" ghost @click="handleRandomPassword">
                {{ t('generatePassword') }}
              </n-button>
            </n-input-group>
          </n-form-item-gi>
        </n-grid>
        <n-grid :cols="3" x-gap="15">
          <n-form-item-gi :label="t('agent.currency')" path="currency">
            <n-select v-model:value="params.currency" :placeholder="$t('agent.currency')" :options="currencyOptions" />
          </n-form-item-gi>
          <n-form-item-gi :label="t('agent.phoneNumber')" path="phoneNumber">
            <n-input-group>
              <n-form-item :show-label="false" path="phoneCode">
                <n-select
                  v-model:value="params.phoneCode"
                  class="!w-120px"
                  :options="countryList"
                  filterable
                  :consistent-menu-width="false"
                  :render-label="renderLabel"
                  :placeholder="$t('agent.phoneArea')"
                />
              </n-form-item>
              <n-form-item :show-label="false" path="phoneNumber">
                <n-input-number v-model:value="params.phoneNumber" :show-button="false" :placeholder="$t('agent.phoneNumber')" :min="0" />
              </n-form-item>
            </n-input-group>
          </n-form-item-gi>
        </n-grid>

        <n-h4 prefix="bar" align-text class="mt-0px!">
          <n-text type="primary">
            {{ t('agent.commission') }}
          </n-text>
        </n-h4>
        <n-grid :cols="1">
          <n-form-item-gi :show-label="false" :show-feedback="false" required class="mb-10px">
            <n-radio-group v-model:value="params.commissionType" @update:value="handleCommissionTypeChange">
              <n-space>
                <n-radio :value="1">
                  {{ $t('Per_Game') }}
                </n-radio>
                <n-radio :value="2">
                  {{ $t('Unified') }}
                </n-radio>
              </n-space>
            </n-radio-group>
          </n-form-item-gi>
        </n-grid>
        <n-grid :cols="4" x-gap="15">
          <n-form-item-gi
            v-for="(item, index) in params.commissions" :key="index" :label="item.gameName" :path="`commissions.${index}.commission`" :rule="{
              required: true,
              trigger: ['blur', 'input'],
              type: 'number',
              min: 0,
              max: 100,
              message: t('agent.commissionRange'),
            }"
          >
            <n-input-number v-model:value="item.commission" :show-button="false" class="w-100%">
              <template #suffix>
                %
              </template>
            </n-input-number>
          </n-form-item-gi>
        </n-grid>
        <n-h4 prefix="bar" align-text class="mt-0px!">
          <n-text type="primary">
            {{ t('agent.rebate') }}
          </n-text>
        </n-h4>
        <n-grid :cols="1">
          <n-form-item-gi :show-label="false" :show-feedback="false" required class="mb-10px">
            <n-radio-group v-model:value="params.rebateType" @update:value="handleRebateTypeChange">
              <n-space>
                <n-radio :value="1">
                  {{ $t('Per_Game') }}
                </n-radio>
                <n-radio :value="2">
                  {{ $t('Unified') }}
                </n-radio>
              </n-space>
            </n-radio-group>
          </n-form-item-gi>
        </n-grid>
        <n-grid :cols="4" x-gap="15">
          <n-form-item-gi
            v-for="(item, index) in params.rebates" :key="index" :label="item.gameName" :path="`rebates.${index}.rebate`" :rule="{
              required: true,
              trigger: ['blur', 'input'],
              type: 'number',
              min: 0,
              max: 100,
              message: t('agent.commissionRange'),
            }"
          >
            <n-input-number v-model:value="item.rebate" :show-button="false" class="w-100%">
              <template #suffix>
                %
              </template>
            </n-input-number>
          </n-form-item-gi>
        </n-grid>
        <n-divider />
        <n-grid :cols="2" x-gap="15">
          <n-form-item-gi :label="t('游戏状态')" required class="mb-10px">
            <n-radio-group v-model:value="params.commissionType">
              <n-space>
                <n-radio :value="1">
                  {{ $t('enable') }}
                </n-radio>
                <n-radio :value="2">
                  {{ $t('disable') }}
                </n-radio>
              </n-space>
            </n-radio-group>
          </n-form-item-gi>
          <n-form-item-gi :label="t('允许余额为零的会员进入桌位')" required class="mb-10px">
            <n-radio-group v-model:value="params.commissionType">
              <n-space>
                <n-space>
                  <n-radio :value="1">
                    {{ $t('enable') }}
                  </n-radio>
                  <n-radio :value="2">
                    {{ $t('disable') }}
                  </n-radio>
                </n-space>
              </n-space>
            </n-radio-group>
          </n-form-item-gi>
        </n-grid>
      </n-form>
    </n-drawer-content>
  </n-drawer>
</template>
