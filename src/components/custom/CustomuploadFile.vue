<script lang="ts" setup>
    import { type UploadFileInfo, UploadCustomRequestOptions } from 'naive-ui';
    import { useUserStore } from '@/store';

    // interface Props {
    //     src: string | undefined;
    //     showPreview?: boolean;
    // }

    interface Emits {
        (e: 'update:value', val: string): void;
        (e: 'finish'): void;
    }

    // const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const userStore = useUserStore();

    const fileList = ref<UploadFileInfo[]>([]);

    const remove = () => emit('update:value', '');

    const customRequest = ({ file, action, headers, onFinish, onError, onProgress }: UploadCustomRequestOptions) => {
        console.log('headers', headers);
        const formData = new FormData();

        formData.append('file', file.file as File);
        fetch(action as string, {
            method: 'POST',
            headers: headers,
            body: formData,
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(json => {
                if (json.code === 1) {
                    throw new Error('File upload failed');
                } else {
                    onFinish();
                    emit('update:value', json.datas);
                    window.$notification?.success({ title: json.message, duration: 1000 });
                }
            })
            .catch(error => {
                console.error(error.message);
                onError();
            });
    };
</script>

<template>
    <n-upload
        v-bind="$attrs"
        v-model:file-list="fileList"
        :max="1"
        :action="userStore.gettemplateupLoadUrl"
        :headers="{
            Authorization: userStore.getJWT,
        }"
        accept="application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        @remove="remove"
        :custom-request="customRequest">
        <slot></slot>
    </n-upload>
</template>

<style lang="scss" scoped></style>
