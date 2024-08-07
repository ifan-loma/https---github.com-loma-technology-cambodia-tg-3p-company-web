import makeRequest from '../../request';

const PREFIX = '/merchant-backend-center/';

// 查询公式配置api
export const getCalculationFormulaTableMapper = makeRequest<Request_API.FormulaRes, null>({
    url: PREFIX + 'calculationFormula/getCalculationFormulaTableMapper',
    method: 'get',
});

// 新增计算公式
export const addCalculationFormulaTable = makeRequest<null, Request_API.Formula[]>({
    url: PREFIX + 'calculationFormula/addCalculationFormulaTable',
    method: 'post',
});
