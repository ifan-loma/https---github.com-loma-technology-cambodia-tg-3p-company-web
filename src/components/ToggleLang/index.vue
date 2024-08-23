<script lang="tsx" setup>
    import { i18n } from '@/locales';
    import { NAvatar } from 'naive-ui';
    import { queryLangeageList } from '~/src/api';
    import { getLocal, setLocal } from '~/src/utils';

    const language = ref<string>(getLocal('language') || 'zh-CN');

    const options = ref<any[]>([]);

    const handleSelect = (key: string) => {
        language.value = key;
        i18n.global.locale = key;
        setLocal('language', key);
        location.reload();
    };

    const getData = async () => {
        options.value = [];
        try {
            const { datas } = await queryLangeageList();
            datas &&
                datas.forEach((item: any) => {
                    // if (item.isEnabled) {
                    //     options.value.push({
                    //         label: item.languageName,
                    //         key: item.languageCode,
                    //         icon: () => {
                    //             return <NAvatar round src={item.languageIcon} size={22} />;
                    //         },
                    //     });
                    // }
                    options.value.push({
                        label: item.languageName,
                        key: item.languageCode,
                        icon: () => {
                            return <NAvatar round src={item.languageIcon} size={22} />;
                        },
                    });
                });
            console.log(datas);
        } catch (err) {
            console.error(err);
        }
    };
    onMounted(() => {
        getData();
    });
</script>
<template>
    <n-dropdown :options="options" trigger="hover" :value="language" placement="bottom-start" :on-select="handleSelect">
        <TheIcon class="cursor-pointer dark:text-light-50" icon="ant-design:translation-outlined" :size="24" />
    </n-dropdown>
</template>
