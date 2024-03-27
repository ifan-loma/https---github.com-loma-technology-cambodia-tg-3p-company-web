import { cloneDeep } from 'lodash-es';

export default function useParams<T>(data: T, props?: any) {
    console.log('props params', props);
    const params = ref(cloneDeep(data)) as Ref<T>;

    const cloneParams = () => cloneDeep(params.value);

    const initParams = () => (params.value = cloneDeep(data));

    const generateParams = () => {
        console.log('vvvvvvvv');
        if (props) {
            for (const key in params.value) {
                params.value[key] = props.curItemdetail[key];
            }
        }
    };

    const handleInit = () => {
        if (props) {
            console.log('666666');
            props.curItemdetail && props.curItemdetail.id ? generateParams() : initParams();
        }
    };

    return {
        params,
        cloneParams,
        initParams,
        handleInit,
        generateParams,
    };
}
