<script lang="ts" setup>
    import { TabsInst } from 'naive-ui';

    import { bettingCommand } from './components';

    import { useUserStore } from '@/store';

    interface Props {
        show: boolean;
        curItemData: any;
        commandData: any;
    }

    interface Emits {
        (e: 'update:show', val: boolean): void;
        (e: 'showGameSettingModal'): void;
    }

    const props = defineProps<Props>();
    const emit = defineEmits<Emits>();

    const userStore = useUserStore();

    const tabsInstRef = ref<TabsInst | null>(null);

    const langlist = computed(() => userStore.getsysLanguage.filter((item: any) => item.id === props.curItemData.languageId));

    const { t } = useI18n();

    const show = computed({
        get() {
            return props.show;
        },
        set(val: boolean) {
            emit('update:show', val);
        },
    });
</script>

<template>
    <n-modal
        v-model:show="show"
        :mask-closable="false"
        class="w-800"
        preset="card"
        :title="`${t('下注指令')} - ${curItemData.groupName}`"
        :bordered="false"
        size="small">
        <n-scrollbar style="max-height: 700px">
            <n-tabs ref="tabsInstRef" type="line" animated>
                <n-tab-pane v-for="(item, index) of langlist" :key="index" :name="item.id" :tab="$t(item.name)">
                    <bettingCommand
                        :lang="item.id"
                        :commandData="commandData"
                        :langCode="item.nameEn"
                        :telegramGroupId="curItemData.telegramGroupId"
                        :gameType="Number(curItemData.gameType)"
                        @showGameSettingModal="emit('showGameSettingModal')" />
                </n-tab-pane>
            </n-tabs>
        </n-scrollbar>
    </n-modal>
</template>
<style lang="scss" scoped>
    :deep(.n-card-header__main) {
        font-weight: 700;
        font-size: 16px;
        border-bottom: 4px solid #259cd8;
        flex: none !important;
    }
</style>
