<script setup lang="ts">
 import { type DraggableEvent, type UseDraggableReturn, VueDraggable } from 'vue-draggable-plus';


    import { useLoading } from '@/hooks';

    import { cloneDeep } from 'lodash-es';

    const { t } = useI18n();

    const { loading, setLoading } = useLoading();
    interface Props {
        show: boolean;
        buttonList: Request_API.RobotInstruction[];
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'handleOrder', val: Request_API.RobotInstruction[]): void;
    }

    const props = defineProps<Props>();

    const emit = defineEmits<Emits>();

    const list = ref<Request_API.RobotInstruction[]>(cloneDeep(props.buttonList));

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });

    const _postData = async () => {
        setLoading(true);
        try {
            emit('handleOrder', list.value);
            show.value = false;
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };

    const onUpdate = (val: any) => {
        console.log('update', val);
    };

    watch(
        () => props.buttonList,
        () => {
            list.value = cloneDeep(props.buttonList);
        },
    );

    const close = () => {
        show.value = false;
    };
</script>

<template>
      <n-modal
        v-model:show="show"
        :mask-closable="false"
        class="w-800 min-h-500"
        preset="card"
        :title="t('菜单按钮预览')"
        :bordered="false"
        size="large"
        :on-after-leave="close">
        <p class="mb-10">
            <span class="text-#ff0000">{{ t('可拖拽调整顺序') }}</span>
        </p>
        <VueDraggable ref="el" v-model="list" :animation="150" ghostClass="ghost" class="grid grid-cols-3 gap-20" @update="onUpdate">
            <div class="bg-#e4e4e4 h-40 flex justify-center items-center rounded-8 cursor-move" v-for="(item, index) in list" :key="index">
                {{ item.buttonName }}
            </div>
        </VueDraggable>
        <template #footer>
            <div class="flex w-100% gap-10 justify-center items-center mt-20">
                <n-button type="success" class="mr-8" @click="_postData" :loading="loading">
                    <template #icon>
                        <TheIcon icon="ant-design:check-circle-outlined" :size="16" />
                    </template>
                    {{ t('保存') }}
                </n-button>
            </div>
        </template>
    </n-modal>
</template>

<style scoped lang="scss"></style>
