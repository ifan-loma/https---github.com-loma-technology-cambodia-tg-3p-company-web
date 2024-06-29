<!--
 * @Description: 
 * @Author: Disha
 * @Date: 2024-02-26 10:15:10
 * @LastEditors: Disha
 * @LastEditTime: 2024-06-26 15:34:40
 * @FilePath: \kk-merchant-web-vue\src\layout\header\components\UserAvatar.vue
-->
<script setup lang="ts">
    import { useUserStore } from '@/store';

    import { renderIcon } from '@/utils';

    import resetPassword from './resetPassword.vue';

    const userStore = useUserStore();

    const { t } = useI18n();

    const show = ref(false);

    const options = computed(() => [
        {
            label: t('修改密码'),
            key: 'reset',
            icon: renderIcon('ant-design:security-scan-outlined', { size: 18 }),
        },
        {
            label: t('退出登录'),
            key: 'logout',
            icon: renderIcon('ant-design:login-outlined', { size: 18 }),
        },
    ]);

    function handleSelect(key: string) {
        if (key === 'logout') {
            window.$dialog?.error({
                content: t('确认退出') + '?',
                title: t('提示'),
                positiveText: t('确定'),
                negativeText: t('取消'),
                async onPositiveClick() {
                    await userStore.logout();
                    window.$notification?.success({ title: `${t('已退出登录')}!`, duration: 1000 });
                },
            });
        } else show.value = true;
    }
</script>

<template>
    <n-dropdown :options="options" @select="handleSelect">
        <div flex items-center cursor-pointer class="ml-10">
            <SvgIcon name="avatar" size="30" class="mr-10 ml-10"></SvgIcon>
            <span hidden sm:block>{{ userStore.getUserName }}</span>
        </div>
    </n-dropdown>
    <resetPassword v-model:show="show" />
</template>
