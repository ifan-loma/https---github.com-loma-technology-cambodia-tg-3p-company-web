import makeRequest from '@/api/request';

const PREFIX = '/kkr-merchant-orchestration-center/';

// Query Formula Configuration API- 查询公式配置api
export const getCalculationFormulaTableMapper = makeRequest({
    url: PREFIX + 'calculationFormula/getCalculationFormulaTableMapper',
    method: 'get',
});

//Query operator field- 查询运算字段api
export const queryOperatorField = makeRequest({
    url: PREFIX + 'calculationFormula/queryOperatorField',
    method: 'get',
});

//Query operator symbols- 查询运算符号api
export const queryOperatorSymbols = makeRequest({
    url: PREFIX + 'calculationFormula/queryOperatorSymbols',
    method: 'get',
});

// Add calculation formula- 新增计算公式
export const addCalculationFormulaTable = makeRequest({
    url: PREFIX + 'calculationFormula/addCalculationFormulaTable',
    method: 'post',
});
