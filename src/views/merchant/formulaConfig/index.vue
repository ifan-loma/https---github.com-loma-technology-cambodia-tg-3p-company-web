<script lang="tsx" setup>
    import { getCalculationFormulaTableMapper, queryOperatorField, queryOperatorSymbols } from '@/api';
    import { TheIcon } from '@/components/custom/index';
    import { useList } from '@/hooks';
    import { cloneDeep } from 'lodash-es';
    import { NButton, NSpace, NTag, type DataTableColumns } from 'naive-ui';
    import editModal from './components/edit/index.vue';

    const { t } = useI18n();

    const params = ref<any>({});

    const { dataList, tableLoading, handleShowModal, getData, curItemdetail, showModel } = useList({
        params,
        queryMethod: getCalculationFormulaTableMapper,
    });

    const STATUS_OPTION = [
        {
            label: t('enable'),
            value: '1',
        },
        {
            label: t('disable'),
            value: '0',
        },
    ];

    const columns: DataTableColumns = [
        {
            title: t('Formula_name'),
            key: 'countName',
            align: 'center',
            width: 160,
        },
        {
            title: t('Formula_description'),
            key: 'remark',
            align: 'center',
            resizable: true,
            minWidth: 280,
            ellipsis: { tooltip: true },
        },
        {
            title: t('calculation_formula'),
            key: 'calculationFormula',
            align: 'center',
            resizable: true,
            minWidth: 200,
            render(row: any) {
                return replaceCalculationFormulaname(row);
            },
        },
        {
            title: t('status'),
            key: 'status',
            align: 'center',
            width: 120,
            render(row: any) {
                return row.status !== null ? (
                    <NTag size="small" round type={row.status.toString() === '0' ? 'error' : 'success'}>
                        {{ default: () => STATUS_OPTION.find(i => i.value.toString() === row.status.toString())?.label }}
                    </NTag>
                ) : (
                    '-'
                );
            },
        },
        {
            title: t('updater'),
            key: 'updatedBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('update_time'),
            key: 'updatedTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('creator'),
            key: 'createdBy',
            align: 'center',
            width: 140,
        },
        {
            title: t('creation_time'),
            key: 'createdTime',
            align: 'center',
            width: 170,
        },
        {
            title: t('operation'),
            key: 'index',
            align: 'center',
            fixed: 'right',
            width: 160,
            render(row) {
                return (
                    <NSpace justify="center">
                        <NButton v-auth="formulaConfig:edit" text type="primary" onClick={() => handleShowModal(row)}>
                            {{ default: () => t('edit'), icon: () => <TheIcon icon="ep:edit" /> }}
                        </NButton>
                    </NSpace>
                );
            },
        },
    ];

    const replaceCalculationFormulaname = (row: any) => {
        let calculationFormula = cloneDeep(row.calculationFormula);
        if (calculationFormula !== null) {
            operatorFieldList.value.forEach((item: any) => {
                calculationFormula = calculationFormula.replaceAll(item.countCode, item.countName);
            });
        }
        return calculationFormula;
    };

    //查询运算字段
    const operatorFieldList = ref<any[]>([]);
    const getOperatorField = async () => {
        try {
            const { datas } = await queryOperatorField();
            operatorFieldList.value = datas;
        } catch (err) {}
    };

    //查询运算字段
    const operatorSymbolsList = ref<any[]>([]);
    const getOperatorSymbols = async () => {
        try {
            const { datas } = await queryOperatorSymbols();
            operatorSymbolsList.value = datas;
        } catch (err) {}
    };

    onMounted(() => {
        getOperatorField();
        getOperatorSymbols();
    });
</script>

<template>
    <CommonPage>
        <CustomdataTable :loading="tableLoading" :columns="columns" :data="dataList" @getData="getData" />
        <editModal
            v-model:show="showModel"
            :curItemdetail="curItemdetail"
            :operatorFieldList="operatorFieldList"
            :operatorSymbolsList="operatorSymbolsList"
            @getData="getData" />
    </CommonPage>
</template>
