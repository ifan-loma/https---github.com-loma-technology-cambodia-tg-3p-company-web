import { resolve } from 'node:path';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';
import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import IconsResolver from 'unplugin-icons/resolver';
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import vueJsx from '@vitejs/plugin-vue-jsx';

import Icons from 'unplugin-icons/vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';

import { getSrcPath } from '../utils';

const customIconPath = resolve(getSrcPath(), 'assets/svg');
export default [
    AutoImport({
        imports: ['vue', 'vue-router', 'vue-i18n', '@vueuse/core'],
        dts: 'types/auto-imports.d.ts',
    }),
    VueI18nPlugin({
        include: resolve(getSrcPath(), './src/locales/**'),
    }),
    Icons({
        compiler: 'vue3',
        customCollections: {
            custom: FileSystemIconLoader(customIconPath),
        },
        scale: 1,
        defaultClass: 'inline-block',
    }),
    Components({
        resolvers: [NaiveUiResolver(), IconsResolver({ customCollections: ['custom'], componentPrefix: 'icon' })],
        dts: 'types/components.d.ts',
    }),
    createSvgIconsPlugin({
        iconDirs: [customIconPath],
        symbolId: 'icon-custom-[dir]-[name]',
        inject: 'body-last',
        customDomId: '__CUSTOM_SVG_ICON__',
    }),
    vueJsx(),
];
