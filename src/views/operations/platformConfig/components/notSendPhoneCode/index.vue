<template>
    <div>
        <n-transfer
            v-model:value="values"
            :options="options"
            source-filterable
            target-filterable
            :source-title="$t('List_of_countries')"
            :target-title="$t('List_of_countries_that_do_not_send_SMS_verification')"
            @update:value="valueChange" />
    </div>
</template>

<script setup lang="tsx">
    import { merchantNotSendPhoneCodeList, notSendPhoneCodeList, saveOrUpdateNotSendPhoneCode } from '@/api';
    import { getLocal } from '@/utils';
    const options = ref<any[]>([]);
    const values = ref<any[]>([]);

    const getData = async () => {
        try {
            const { datas } = await notSendPhoneCodeList();
            datas &&
                datas.forEach((item: any) => {
                    options.value.push({
                        label: (getLocal('language') === 'zh-CN' ? item.countryCnName : item.countryEnName) + '(' + item.phoneCode + ')',
                        value: item.id,
                    });
                });
        } catch (err) {
            console.error(err);
        }
    };

    const getMerchantNotSendPhoneCodeList = async () => {
        try {
            const { datas } = await merchantNotSendPhoneCodeList();
            values.value = [];
            datas &&
                datas.forEach((item: any) => {
                    values.value.push(item.id);
                });
        } catch (err) {
            console.error(err);
        }
    };

    const valueChange = async (val: any) => {
        try {
            await saveOrUpdateNotSendPhoneCode({
                params: val,
            });
        } catch (err) {
            console.error(err);
        } finally {
            getMerchantNotSendPhoneCodeList();
        }
    };

    onMounted(() => {
        getData();
        getMerchantNotSendPhoneCodeList();
    });
</script>
