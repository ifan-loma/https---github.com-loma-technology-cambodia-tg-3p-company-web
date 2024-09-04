<script lang="tsx" setup>
    import { addVenueConfig, editVenueConfig } from '@/api';
    import { useCustomModal } from '@/hooks';
    import { FormInst } from 'naive-ui';

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'getData'): void;
    }

    const props = defineProps<{
        show: boolean;
        propsData: any;
    }>();

    const emit = defineEmits<Emits>();

    const { showModal } = useCustomModal(props, emit);

    const { t } = useI18n();
    const params = ref({
        id: '',
        merchantCode: '',
        gameVenueCode: '',
        currency: '',
        json: [] as any,
    });

    const getArray = (obj: any, arr: any[]) => {
        for (let key in obj) {
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                arr.push({
                    label: key,
                    children: getArray(obj[key], []),
                });
            } else {
                arr.push({
                    label: key,
                    value: obj[key].toString(),
                });
            }
        }

        return arr;
    };

    const handleInit = async () => {
        params.value.id = props.propsData.id;
        params.value.merchantCode = props.propsData.merchantCode;
        params.value.gameVenueCode = props.propsData.gameVenueCode;
        params.value.currency = props.propsData.currency;
        params.value.json = [];
        getArray(JSON.parse(props.propsData.json), params.value.json);
    };

    const getJson = (arr: any, obj: {}) => {
        arr.forEach((item: any) => {
            if (item.children) {
                obj[item.label] = getJson(item.children, {});
            } else {
                obj[item.label] = item.value;
            }
        });
        return obj;
    };

    const formRef = ref<FormInst | null>(null);
    const loading = ref(false);
    const submit = (e: MouseEvent) => {
        e.preventDefault();
        formRef.value?.validate(async errors => {
            if (!errors) {
                loading.value = true;
                let json = ref<any>({});
                getJson(params.value.json, json.value);
                console.log(params.value);
                if (props.propsData.type === 1) {
                    //新增
                    try {
                        await addVenueConfig({
                            params: {
                                id: params.value.id,
                                gameVenueCode: params.value.gameVenueCode,
                                merchantCode: params.value.merchantCode,
                                currency: params.value.currency,
                                json: JSON.stringify(json.value),
                            },
                        });
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                        emit('getData');
                        showModal.value = false;
                    } finally {
                        loading.value = false;
                    }
                } else {
                    //编辑
                    try {
                        await editVenueConfig({
                            params: {
                                id: params.value.id,
                                gameVenueCode: params.value.gameVenueCode,
                                merchantCode: params.value.merchantCode,
                                currency: params.value.currency,
                                json: JSON.stringify(json.value),
                            },
                        });
                        window.$notification?.success({ title: t('operation_successful'), duration: 1000 });
                        emit('getData');
                        showModal.value = false;
                    } finally {
                        loading.value = false;
                    }
                }
            }
        });
    };

    watch(
        () => showModal.value,
        n => {
            if (n) {
                handleInit();
            }
        },
    );
</script>
<template>
    <n-drawer v-model:show="showModal" width="550">
        <n-drawer-content :title="props.propsData.type === 1 ? $t('add_operators') : $t('edit_operators')" closable>
            <n-form ref="formRef" :model="params" label-placement="top" label-width="160" label-align="left">
                <div class="text-#ed1324 font-500 text-12 mb-15">* {{ $t('tips_third_info') }}</div>

                <n-form-item
                    :label="item.label"
                    v-for="(item, index) in params.json"
                    :key="index"
                    :path="`json[${index}].value`"
                    :rule="[
                        {
                            type: item.children ? 'array' : '',
                            required: item.children ? false : true,
                            message: `${$t('please_enter')}${item.label}`,
                            trigger: ['input', 'blur'],
                        },
                    ]">
                    <CustomInput v-model:value="item.value" :placeholder="item.label" v-if="!item.children" />
                    <n-card v-else>
                        <n-form-item
                            :label="item2.label"
                            v-for="(item2, index2) in item.children"
                            :key="index"
                            :path="`json[${index}].children[${index2}].value`"
                            :rule="[
                                {
                                    required: true,
                                    message: `${$t('please_enter')}${item2.label}`,
                                    trigger: ['input', 'blur'],
                                },
                            ]">
                            <CustomInput v-model:value="item2.value" :placeholder="item2.label" />
                        </n-form-item>
                    </n-card>
                </n-form-item>
            </n-form>
            <template #footer>
                <div class="w-100% f-c-c">
                    <n-button type="primary" @click="submit" :loading="loading">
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
