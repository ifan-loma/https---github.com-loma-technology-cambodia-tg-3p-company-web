/*
 * @Author: your name
 * @Date: 2024-03-02 16:15:00
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 19:24:37
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\main.ts
 */
import '@/styles/index.scss';
import '@/styles/reset.css';
import 'uno.css';
import 'virtual:svg-icons-register';

// import { postbackendFullSource } from '@/api';

import { createApp } from 'vue';

import { setupGlobDirectives } from '@/directives';

import App from './App.vue';

import { setupStore } from './store';

import { setupRouter } from './router';

import { MotionPlugin } from '@vueuse/motion';

import { setupI18n } from './locales';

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
}

setupApp();
