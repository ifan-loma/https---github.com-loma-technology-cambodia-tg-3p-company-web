import useBoolean from './useBoolean';

export default function useShowModal(props: any, emit: any, handleInit?: Function) {
    const modalOptions: any = {
        size: 'huge',
        preset: 'card',
    };

    const { bool: modalLoading, setBool: setModalLoading } = useBoolean(false);

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    return {
        modalOptions,
        show,
        setModalLoading,
        modalLoading,
    };
}
