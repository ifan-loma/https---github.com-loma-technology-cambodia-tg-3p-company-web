<script setup lang="tsx">
    import { useUserStore } from '@/store';
    import { i18nChangeLanguage } from '@wangeditor-next/editor';
    import { Editor, Toolbar } from '@wangeditor-next/editor-for-vue';
    import '@wangeditor-next/editor/dist/css/style.css'; // 引入 css

    const userStore = useUserStore();
    defineOptions({
        name: 'picUpload',
    });

    const { t, locale } = useI18n();

    const props = defineProps<{
        richData: string | null;
        readonly: boolean;
    }>();

    const $emit = defineEmits(['getData']);

    const mode = 'default';
    const spinShow = ref(false);
    // 编辑器实例，必须用 shallowRef
    const editorRef = shallowRef();

    // 内容 HTML
    const valueHtml = ref('');
    const toolbarConfig: any = {
        toolbarKeys: props.readonly
            ? ['fullScreen']
            : [
                  'bold',
                  'underline',
                  'through',
                  'code',
                  'sub',
                  'sup',
                  'clearStyle',
                  'color',
                  'bgColor',
                  'fontSize',
                  'fontFamily',
                  'indent',
                  'delIndent',
                  'justifyLeft',
                  'justifyRight',
                  'justifyCenter',
                  'justifyJustify',
                  'lineHeight',
                  'divider',
                  'emotion',
                  'insertLink',
                  'codeBlock',
                  'blockquote',
                  'headerSelect',
                  'todo',
                  'redo',
                  'undo',
                  'bulletedList',
                  'numberedList',
                  //表格功能分组
                  {
                      key: 'table-style',
                      title: t('table'),
                      menuKeys: [
                          'insertTable',
                          'deleteTable',
                          'insertTableRow',
                          'deleteTableRow',
                          'insertTableCol',
                          'deleteTableCol',
                          'tableHeader',
                          'tableFullWidth',
                      ],
                  },
                  //上传图片分组
                  {
                      key: 'img-style',
                      title: t('image'),
                      menuKeys: ['uploadImage', 'insertImage', 'deleteImage', 'editImage', 'imageWidth30', 'imageWidth50', 'imageWidth100'],
                  },
                  //视频图片分组
                  {
                      key: 'video-style',
                      title: t('video'),
                      menuKeys: ['insertVideo', 'uploadVideo', 'editVideoSize'],
                  },
                  'fullScreen',
              ],
        excludeKeys: [], //隐藏指定菜单项
    };
    const editorConfig = {
        placeholder: t('enter_content'),
        readonly: props.readonly, //是否只读，默认false
        autoFocus: false, //是否自动focus,默认false
        scroll: true, //配置编辑器是否支持滚动，默认true。注意：此时不要固定
        maxLength: 1000, //最大限制，避免内容过多卡顿
        MENU_CONF: {},
    };

    editorConfig.MENU_CONF['uploadImage'] = {
        server: userStore.getUploadImgUrl, // 服务端上传地址，根据实际业务改写
        headers: {
            Authorization: userStore.getJWT,
        },
        fieldName: 'file',
        maxFileSize: 10 * 1024 * 1024, //单个文件最大体积限制
        maxNumberOfFiles: 10, //最多可上传几个文件，默认100
        allowedFileTypes: ['image/*'],
        timeout: 10 * 1000, //超时时间10秒
        //上传前
        onBeforeUpload(files: any) {
            spinShow.value = true;
            return files;
        },
        //自定义插入图片
        customInsert(res: any, insertFn: (arg0: any) => void) {
            if (res.datas.url) {
                insertFn(res.datas.url);
                spinShow.value = false;
            }
        },
    };

    editorConfig.MENU_CONF['uploadVideo'] = {
        server: userStore.getUploadUrl,
        headers: {
            Authorization: userStore.getJWT,
        },
        fieldName: 'file',
        maxFileSize: 50 * 1024 * 1024,
        maxNumberOfFiles: 3,
        allowedFileTypes: ['video/*'],
        timeout: 30 * 1000, //超时时间10秒
        //上传前
        onBeforeUpload(files: any) {
            spinShow.value = true;
            return files;
        },
        // 自定义插入图片
        customInsert(res: any, insertFn: (arg0: any) => void) {
            if (res.datas.url) {
                insertFn(res.datas.url);
                spinShow.value = false;
            }
        },
    };

    watch(
        () => props.richData,
        o => {
            valueHtml.value = props.richData === null ? '' : props.richData;
        },
    );

    onMounted(() => {
        locale.value === 'zh-CN' ? i18nChangeLanguage('zh-CN') : i18nChangeLanguage('en');
        nextTick(() => {
            valueHtml.value = props.richData === null ? '' : props.richData;
        });
    });

    //编辑器创建完成时的回调函数
    const handleCreated = (editor: any) => {
        editorRef.value = Object.seal(editor);
    };

    //编辑器内容变化是的回调函数
    const handleChange = (editor: any) => {
        $emit('getData', editor.getHtml());
    };

    // 组件销毁时，也及时销毁编辑器
    onBeforeUnmount(() => {
        const editor = editorRef.value;
        if (editor == null) return;
        editor.destroy();
    });
</script>

<template>
    <n-spin :show="spinShow" class="border-1 border-solid border-#ccc">
        <Toolbar :editor="editorRef" :defaultConfig="toolbarConfig" :mode="mode" style="border-bottom: 1px solid #ccc" />
        <n-message-provider>
            <Editor
                v-model="valueHtml"
                :defaultConfig="editorConfig"
                :mode="mode"
                style="height: 500px; overflow-y: hidden"
                @onCreated="handleCreated"
                @onChange="handleChange" />
        </n-message-provider>
    </n-spin>
</template>
