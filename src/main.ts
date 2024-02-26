import '@/styles/reset.css';
import '@/styles/index.scss';
import 'uno.css';
import 'virtual:svg-icons-register';

// import { postbackendFullSource } from '@/api';

import { createApp } from 'vue';

import { setupGlobDirectives } from '@/directives';

import App from './App.vue';

import { setupStore } from './store';

import { setupRouter } from './router';

import { setupI18n } from './locales';

import { setupNaiveDiscreteApi } from './utils';

async function setupApp() {
    const app = createApp(App);

    setupStore(app);

    setupI18n(app);

    setupNaiveDiscreteApi();

    await setupRouter(app);

    setupGlobDirectives(app);

    app.mount('#app');
}

setupApp();
