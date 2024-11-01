<script lang="ts" setup>
    import { addCalculationFormulaTable } from '@/api';
    import { useCustomForm, useCustomModal, useParams } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { FormItemRule, type FormRules } from 'naive-ui';

    const { t } = useI18n();

    interface Props {
        show: boolean;
        curItemdetail: any;
        operatorFieldList: any;
        operatorSymbolsList: any;
    }
    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const PARAMS = {
        countCode: '',
        calculationFormula: '',
        calculationName: '',
        status: 1,
    };

    const { modalLoading, showModal, setModalLoading } = useCustomModal(props, emit);
    const { formRef, submit } = useCustomForm();
    const { params } = useParams(PARAMS, props);

    const STATUS_OPTION = [
        {
            label: t('enable'),
            value: 1,
        },
        {
            label: t('disable'),
            value: 0,
        },
    ];

    const rules: FormRules = {
        calculationFormula: [
            {
                required: true,
                message: t('The_calculation_formula_cannot_be_empty'),
                trigger: ['blur', 'input'],
            },
            {
                required: true,
                validator: (rule: FormItemRule, value: string) => {
                    if (value.includes(' ')) {
                        return new Error(t('The_current_formula_is_not_established_please_check'));
                    }
                    if (value.includes('undefined')) {
                        return new Error(t('The_current_formula_is_not_established_please_check'));
                    }

                    if (/[-+*\/]+$/.test(value)) {
                        return new Error(t('The_formula_is_incorrect_and_cannot_end_with_the_operator'));
                    }

                    if (/^[\+\-\*\/]/.test(value)) {
                        return new Error(t('The_formula_is_incorrect_and_cannot_start_with_the_operator'));
                    }
                    if (/\(\)/.test(value)) {
                        return new Error(t('The_formula_is_incorrect_and_there_is_an_empty_parentheses'));
                    }
                    if (/[\+\-\*\/]{2,}/.test(value)) {
                        return new Error(t('The_formula_is_incorrect_and_the_operational_symbol_cannot_be_continuous'));
                    }
                    let stack1 = [] as any;
                    for (var i = 0, item1; i < value.replace(/\s/g, '').length; i++) {
                        item1 = value.replace(/\s/g, '').charAt(i);
                        if (item1 === '(') {
                            stack1.push('(');
                        } else if (item1 === ')') {
                            if (stack1.length > 0) {
                                stack1.pop();
                            } else {
                                return new Error(t('The_formula_is_incorrect, "()"_is_missing'));
                            }
                        }
                    }
                    if (stack1.length !== 0) {
                        return new Error(t('The_formula_is_incorrect, "()"_is_missing'));
                    }
                    if (/\([\+\-\*\/]/.test(value.replace(/\s/g, ''))) {
                        return new Error(t('The_formula_is_incorrect_the_right_side_of_(_cannot_be_a_operator'));
                    }
                    if (/[\+\-\*\/]\)/.test(value.replace(/\s/g, ''))) {
                        return new Error(t('The_formula_is_incorrect_the_left_side_of_the_)_cannot_be_a_operator'));
                    }
                    if (/[^\+\-\*\/\(]\(/.test(value.replace(/\s/g, ''))) {
                        return new Error(t('The_formula_is_incorrect_the_left_side_of_the_(_on_the_left_can_not_be_parameters'));
                    }
                    if (/\)[^\+\-\*\/\)]/.test(value.replace(/\s/g, ''))) {
                        return new Error(t('The_formula_is_incorrect_the_right_side_of_)_cannot_be_parameters'));
                    }
                },
                trigger: ['blur', 'input'],
            },
        ],
    };

    const postData = async () => {
        setModalLoading(true);
        try {
            await addCalculationFormulaTable({
                params: {
                    countCode: params.value.countCode,
                    status: params.value.status,
                    calculationFormula: params.value.calculationFormula,
                },
            });
            window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
            showModal.value = false;
            emit('getData');
        } finally {
            setModalLoading(false);
        }
    };

    const handleInit = () => {
        params.value.calculationName = cloneDeep(props.curItemdetail.calculationFormula);
        params.value.countCode = props.curItemdetail.countCode;
        params.value.status = props.curItemdetail.status === null ? 1 : props.curItemdetail.status;
        params.value.calculationFormula = props.curItemdetail.calculationFormula === null ? '' : props.curItemdetail.calculationFormula;
        if (props.curItemdetail.calculationFormula !== null) {
            isDouble.value = true;
            props.operatorFieldList.forEach((item: any) => {
                if (params.value.calculationName.includes(item.countCode)) {
                    params.value.calculationName = params.value.calculationName.replaceAll(item.countCode, item.countName);
                }
            });
        }
    };

    watch(
        () => props.show,
        o => {
            if (o) handleInit();
        },
    );

    const isDouble = ref(false);
    const chooseField = (item: any) => {
        if (params.value.calculationFormula && isDouble.value) {
            window.$notification?.error({ title: t('Cannot_select_the_field_name_continuously'), duration: 1000 });
            return;
        }
        if (params.value.calculationFormula === null) {
            params.value.calculationFormula = '';
        }
        if (params.value.calculationName === null) {
            params.value.calculationName = '';
        }
        params.value.calculationFormula += item.countCode;
        params.value.calculationName += item.countName;
        isDouble.value = true;
    };

    const chooseSymbol = (item: any) => {
        if (params.value.calculationFormula === null) {
            params.value.calculationFormula = '';
        }
        if (params.value.calculationName === null) {
            params.value.calculationName = '';
        }
        params.value.calculationFormula += item.countCode;
        params.value.calculationName += item.countCode;
        isDouble.value = false;
    };

    const ClearInput = () => {
        isDouble.value = false;
        params.value.calculationFormula = '';
        params.value.calculationName = '';
    };
</script>
<template>
    <n-drawer v-model:show="showModal" width="800" :mask-closable="false">
        <n-drawer-content :title="$t('Edit_formula')" closable>
            <CustomForm ref="formRef" :model="params" :rules="rules" @handle="postData" require-mark-placement="left">
                <n-form-item :label="$t('Formula_name') + ' : '">
                    <div class="font-700">{{ props.curItemdetail.countName }}</div>
                </n-form-item>
                <n-form-item :label="$t('Formula_description') + ' : '">
                    <div class="font-700">{{ props.curItemdetail.remark }}</div>
                </n-form-item>
                <n-form-item :label="$t('status')" :required="true">
                    <n-radio-group v-model:value="params.status">
                        <n-space>
                            <n-radio v-for="(option, index) in STATUS_OPTION" :key="index" :value="option.value">
                                {{ option.label }}
                            </n-radio>
                        </n-space>
                    </n-radio-group>
                </n-form-item>
                <n-form-item label-placement="top" label-align="left" path="calculationFormula">
                    <template #label>
                        <div class="flex justify-between items-baseline">
                            <div class="font-700 text-14">{{ $t('calculation_formula') }}</div>
                            <div class="text-11 text-#ed1324 ml-15">{{ $t('For_example_(Field_1*Field_2)+(Field_3*Field_4)') }}</div>
                        </div>
                    </template>
                    <div class="w-100%">
                        <n-input-group>
                            <n-input
                                v-model:value="params.calculationName"
                                :placeholder="$t('Click_the_following_field_name_and_mathematical_symbol_editing_calculation_formula')"
                                readonly
                                clearable
                                :on-clear="ClearInput" />
                            <n-button type="error" icon="clear" @click="ClearInput">
                                <template #icon>
                                    <TheIcon icon="ant-design:clear-outlined"></TheIcon>
                                </template>
                                {{ $t('Empty_Clear') }}
                            </n-button>
                        </n-input-group>

                        <n-collapse display-directive="show" arrow-placement="right" class="mt-12">
                            <n-collapse-item :title="$t('Expand_Hidden')">
                                <n-grid x-gap="10" :cols="2">
                                    <n-gi>
                                        <div class="text-center mb-8">
                                            <n-button text type="primary" class="!font-700 underline">{{ $t('Field_name') }}</n-button>
                                        </div>

                                        <n-button-group vertical class="w-100%">
                                            <n-button
                                                class="h-35 w-100% mb-4"
                                                v-for="(item, index) in props.operatorFieldList"
                                                :key="index"
                                                @click="chooseField(item)">
                                                {{ item.countName }}
                                            </n-button>
                                        </n-button-group>
                                    </n-gi>
                                    <n-gi>
                                        <div class="text-center mb-8">
                                            <n-button text type="primary" class="!font-700 underline">{{ $t('Operational_symbol') }}</n-button>
                                        </div>

                                        <n-button-group vertical class="w-100%">
                                            <n-button
                                                class="h-35 w-100% mb-4"
                                                v-for="(item, index) in props.operatorSymbolsList"
                                                :key="index"
                                                @click="chooseSymbol(item)">
                                                {{ item.countCode }}
                                            </n-button>
                                        </n-button-group>
                                    </n-gi>
                                </n-grid>
                            </n-collapse-item>
                        </n-collapse>
                    </div>
                </n-form-item>
                <n-form-item :label="$t('summary') + ' : '" label-placement="top" label-align="left">
                    <n-table :bordered="true" :single-line="false">
                        <thead>
                            <tr>
                                <th class="!text-center !w-140">{{ $t('Field_name') }}</th>
                                <th class="!text-center">{{ $t('Brief_description') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in operatorFieldList" :key="index">
                                <td class="!text-center !w-140">{{ item.countName }}</td>
                                <td>{{ item.remark }}</td>
                            </tr>
                        </tbody>
                    </n-table>
                </n-form-item>
            </CustomForm>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="modalLoading" v-auth="'formulaConfig:save'">
                        <template #icon>
                            <TheIcon icon="ant-design:save-outlined" />
                        </template>
                        {{ $t('save') }}
                    </n-button>
                </div>
            </template>
        </n-drawer-content>
    </n-drawer>
</template>
