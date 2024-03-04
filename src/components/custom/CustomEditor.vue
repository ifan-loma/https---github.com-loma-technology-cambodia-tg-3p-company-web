<script setup lang="ts">
    import '@wangeditor/editor/dist/css/style.css';
    import { i18nChangeLanguage } from '@wangeditor/editor';
    import { Editor, Toolbar } from '@wangeditor/editor-for-vue';

    interface Props {
        height: number;
    }

    withDefaults(defineProps<Props>(), { height: 300 });

    const { locale } = useI18n();

    const editorRef = shallowRef();

    const valueHtml = ref('<p>hello</p>');

    const toolbarConfig = {};
    const editorConfig = { placeholder: '请输入内容...' };

    const handleCreated = editor => {
        editorRef.value = editor;
    };

    onMounted(() => {
        i18nChangeLanguage(locale.value === 'zh' ? 'zh-CN' : 'en');
    });

    onBeforeUnmount(() => {
        const editor = editorRef.value;
        if (editor == null) return;
        editor.destroy();
    });
</script>

<template>
    <n-card>
        <Toolbar style="border-bottom: 1px solid #ccc" :editor="editorRef" :defaultConfig="toolbarConfig" mode="simple" />
        <Editor
            :style="`height: ${height}px; overflow-y: hidden`"
            v-model="valueHtml"
            :defaultConfig="editorConfig"
            mode="simple"
            @onCreated="handleCreated" />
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
