import { useLangStore } from '@/store';

export default function useLangLabel() {
    const langStore = useLangStore();

    const languageList = computed(() => langStore.getlanguageLabel);

    const setLanguage = langStore.setLanguage;

    if (!langStore.getlanguageLabel.length) {
        langStore.getLanguageList();
    }

    return {
        languageList,
        setLanguage,
    };
}
