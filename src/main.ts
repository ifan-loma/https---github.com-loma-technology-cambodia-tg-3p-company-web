import '@/styles/index.scss';
import '@/styles/reset.css';
import 'uno.css';
import 'virtual:svg-icons-register';

import { createApp } from 'vue';

import { setupGlobDirectives } from '@/directives';

import App from './App.vue';

import { setupStore } from './store';

import { setupRouter } from './router';

import { MotionPlugin } from '@vueuse/motion';

import { setupI18n, loadLocaleMessages } from './locales';

import { setupNaiveDiscreteApi } from './utils';

async function setupApp() {
    const app = createApp(App);

    setupStore(app);
    app.use(MotionPlugin);
    setupI18n(app);

    setupNaiveDiscreteApi();

    await setupRouter(app);

    setupGlobDirectives(app);

    app.mount('#app');

    await loadLocaleMessages().then(() => {
        app.mount('#app');
    });
    // try {
    //     const getLoacalMessages = async () => {
    //         try {
    //             const { datas } = await getTanslateMessages();
    //             Object.keys(datas).forEach(item => {
    //                 i18n.global.setLocaleMessage(item, datas[item as keyof typeof datas]);
    //             });
    //             app.mount('#app');
    //         } catch (error) {
    //             app.mount('#app');
    //         }
    //     };
    //     getLoacalMessages();
    // } catch (err) {
    //     console.error(err);
    // }
}

setupApp();
