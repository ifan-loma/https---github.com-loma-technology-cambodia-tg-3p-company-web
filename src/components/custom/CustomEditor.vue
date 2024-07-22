<!--
 * @Author: your name
 * @Date: 2024-03-04 19:07:45
 * @LastEditors: your name
 * @LastEditTime: 2024-03-23 12:36:19
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\components\custom\CustomEditor.vue
-->
<script setup lang="ts">
    import '@wangeditor/editor/dist/css/style.css';
    import { i18nChangeLanguage } from '@wangeditor/editor';
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue';

    interface Props {
        height?: number;
        value?: string;
        disabled?: boolean;
    }

    interface Emits {
        (e: 'update:value', val: string): void;
        (e: 'blur'): void;
        (e: 'change'): void;
    }

    const props = withDefaults(defineProps<Props>(), { height: 300, disabled: false });

    const emit = defineEmits<Emits>();

    const { t, locale } = useI18n();

    const editorRef = shallowRef();

    const toolbarConfig: any = {};

    toolbarConfig.excludeKeys = ['fullScreen', 'codeBlock', 'todo'];

    const editorConfig = { placeholder: t('请输入内容'), readOnly: false, autoFocus: false };

    const handleCreated = editor => {
        editorRef.value = Object.seal(editor);
    };

    onMounted(() => {
        i18nChangeLanguage(locale.value === 'zh' ? 'zh-CN' : 'en');
    });

    onBeforeUnmount(() => {
        const editor = editorRef.value;
        if (editor == null) return;
        editor.destroy();
    });

    const inpValue = computed<string>({
        get() {
            return props.value as string;
        },
        set(val: string) {
            if (val !== '<p><br></p>') {
                emit('change');
                emit('update:value', val);
            } else {
                emit('update:value', '');
            }
        },
    });

    const handleBlur = () => {
        emit('blur');
    };

    watch(
        () => props.disabled,
        disabled => {
            if (disabled) {
                editorConfig.readOnly = true;
            }
        },
        { immediate: true },
    );
</script>

<template>
    <n-card>
        <Toolbar style="border-bottom: 1px solid #ccc" :editor="editorRef" :defaultConfig="toolbarConfig" mode="simple" />
        <Editor
            :style="`height: ${height}px; overflow-y: hidden`"
            v-model="inpValue"
            :defaultConfig="editorConfig"
            mode="simple"
            readonly
            @onCreated="handleCreated"
            @onBlur="handleBlur" />
    </n-card>
</template>

<style scoped>
    :deep(.w-e-toolbar) {
        background: inherit !important;
        border-color: #999 !important;
    }
    :deep(.w-e-text-container) {
        background: inherit;
        border-color: #999 !important;
    }
</style>
