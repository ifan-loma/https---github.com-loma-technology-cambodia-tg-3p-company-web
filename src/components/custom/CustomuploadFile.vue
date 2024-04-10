<script lang="ts" setup>
    import { type UploadFileInfo, UploadCustomRequestOptions } from 'naive-ui';
    import { useUserStore } from '@/store';
    interface Props {
        value: string | undefined;
        target: number;
    }

    interface Emits {
        (e: 'update:value', val: string): void;
        (e: 'finish'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const userStore = useUserStore();

    const fileList = ref<UploadFileInfo[]>([]);

    const remove = () => emit('update:value', '');

    const customRequest = ({ file, action, headers, onFinish, onError }: UploadCustomRequestOptions) => {
        const formData = new FormData();
        formData.append('file', file.file as File);
        fetch(action as string, {
            method: 'POST',
            headers: headers as any,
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
                    window.$notification?.error({ title: json.message, duration: 1000 });
                    throw new Error('File upload failed');
                } else {
                    onFinish();
                    emit('update:value', json.datas);
                    emit('finish');
                    window.$notification?.success({ title: json.message, duration: 1000 });
                }
            })
            .catch(error => {
                console.error(error.message);
                onError();
            });
    };

    watchEffect(() => {
        if (props.target && props.value) {
            fileList.value = [
                {
                    id: 'excel',
                    name: props.value,
                    status: 'finished',
                },
            ];
        } else {
            fileList.value = [];
        }
    });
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
