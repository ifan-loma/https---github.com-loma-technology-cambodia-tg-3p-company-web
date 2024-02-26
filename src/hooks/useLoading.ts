import useBoolean from './useBoolean';

export default function useLoading(initValue = false) {
    const { bool: loading, setBool: setLoading } = useBoolean(initValue);

    return {
        loading,
        setLoading,
    };
}
