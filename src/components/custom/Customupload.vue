<script lang="ts" setup>
    import { type UploadFileInfo } from 'naive-ui';
    import { useUserStore } from '@/store';

    interface Props {
        src: string | undefined;
        showPreview?: boolean;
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

    const remove = () => emit('update:src', '');

    const finish = ({ event }: { file: UploadFileInfo; event?: ProgressEvent }) => {
        const res = JSON.parse((event?.target as XMLHttpRequest).response);
        emit('update:src', res.datas.url);
        emit('finish');
    };

    const beforeUpload = async ({ file }: { file: UploadFileInfo }) => {
        if (file.file) {
            if (file.file?.size > 1024 * 1024) {
                window.$notification?.error({
                    title: t('请上传大小不超过1MB格式为png/jpg/jpeg的图片'),
                    duration: 1000,
                });
                return false;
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
        :action="userStore.getUploadUrl"
        :headers="{
            Authorization: userStore.getJWT,
        }"
        :show-preview-button="showPreview"
        list-type="image-card"
        :max="1"
        accept="image/png, image/jpeg, image/jpg"
        @remove="remove"
        @error="remove"
        @before-upload="beforeUpload"
        @finish="finish">
        <TheIcon icon="ant-design:plus-circle-outlined" :size="32" />
    </n-upload>
</template>

<style lang="scss" scoped></style>
