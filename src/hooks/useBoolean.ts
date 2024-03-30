/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-03-30 13:58:54
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\hooks\useBoolean.ts
 */
export default function useBoolean(initValue = false) {
    const bool = ref(initValue);
    function setBool(value: boolean) {
        bool.value = value;
    }
    function setTrue() {
        setBool(true);
    }
    function setFalse() {
        setBool(false);
    }
    function toggle() {
        setBool(!bool.value);
    }

    return {
        bool,
        setBool,
        setTrue,
        setFalse,
        toggle,
    };
}
