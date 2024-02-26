import useBoolean from './useBoolean';

interface optionstype {
    title?: Array<string>;
    id?: string;
}

export default function useCustomModal(props: any, emit: any, options?: optionstype) {
    const { bool: modalLoading, setBool: setModalLoading } = useBoolean(false);

    const showModal = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    const isEdit = computed(() => props.curItemdetail && !!props.curItemdetail[options?.id || 'id']);

    const title = computed(() => (!options?.title ? '' : options?.title[1] ? options?.title[Number(isEdit.value)] : options?.title[0]));

    return {
        title,
        modalLoading,
        showModal,
        isEdit,
        setModalLoading,
    };
}
