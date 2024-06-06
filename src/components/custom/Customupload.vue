<!--
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-06-06 16:21:13
 * @Description: 
 * @FilePath: \kk-merchant-web-vue\src\components\custom\Customupload.vue
-->
<script lang="ts" setup>
    import { useUserStore } from '@/store';
    import { type UploadFileInfo } from 'naive-ui';

    interface Props {
        src: string | undefined;
        showPreview?: boolean;
        type?: number | undefined;
    }

    interface Emits {
        (e: 'update:src', val: string): void;
        (e: 'finish'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const { t } = useI18n();
    const userStore = useUserStore();

    const fileList = ref<UploadFileInfo[]>([]);

    const accept = ref('image/png, image/jpeg, image/jpg');

    if (props.type && !!props.type) {
        accept.value = 'image/webp, image/jpeg, image/jpg';
    }

    const remove = () => emit('update:src', '');

    const finish = ({ event }: { file: UploadFileInfo; event?: ProgressEvent }) => {
        const res = JSON.parse((event?.target as XMLHttpRequest).response);
        emit('update:src', res.datas.url);
        emit('finish');
    };

    const beforeUpload = async ({ file }: { file: UploadFileInfo }) => {
        if (file.file) {
            if (props.type && !!props.type) {
                if (file.file?.size > 500 * 1024) {
                    window.$notification?.error({
                        title: t('请上传大小不超过500KB,格式为webp/jpg/jpeg的图片'),
                        duration: 1000,
                    });
                    return false;
                }
            } else {
                if (file.file?.size > 1024 * 1024) {
                    window.$notification?.error({
                        title: t('请上传大小不超过1MB格式为png/jpg/jpeg的图片'),
                        duration: 1000,
                    });
                    return false;
                }
            }
        }
        return true;
    };

    watchEffect(() => {
        if (props.src) {
            fileList.value = [
                {
                    id: 'images',
                    name: 'images',
                    status: 'finished',
                    url: props.src,
                },
            ];
        }
    });
</script>

<template>
    <n-upload
        v-bind="$attrs"
        v-model:file-list="fileList"
        :action="!props.type ? userStore.getUploadUrl : userStore.getUploadImgUrl"
        :headers="{
            Authorization: userStore.getJWT,
        }"
        :show-preview-button="showPreview"
        list-type="image-card"
        :max="1"
        :accept="accept"
        @remove="remove"
        @error="remove"
        @before-upload="beforeUpload"
        @finish="finish">
        <TheIcon icon="ant-design:plus-circle-outlined" :size="32" />
    </n-upload>
</template>

<style lang="scss" scoped></style>
