import { defineConfig, presetAttributify, presetUno } from 'unocss';

export default defineConfig({
    content: {
        pipeline: {
            exclude: ['node_modules', '.git', '.github', '.husky', '.vscode', 'build', 'dist', 'mock', 'public', 'types', './stats.html'],
        },
    },
    presets: [presetUno(), presetAttributify()],
    shortcuts: [
        ['wh-full', 'w-full h-full'],
        ['f-c-c', 'flex justify-center items-center'],
        ['f-b-s', 'flex justify-between items-start'],
        ['flex-col', 'flex flex-col'],
        ['flex-x-center', 'flex justify-center'],
        ['flex-y-center', 'flex items-center'],
        ['absolute-lt', 'absolute left-0 top-0'],
        ['absolute-lb', 'absolute left-0 bottom-0'],
        ['absolute-rt', 'absolute right-0 top-0'],
        ['absolute-rb', 'absolute right-0 bottom-0'],
        ['absolute-center', 'absolute-lt f-c-c wh-full'],
        ['text-ellipsis', 'truncate'],
        ['b-b-s', 'border border-#efeff5 border-solid'],
        ['b-b-b', 'border border-#000000 border-solid'],
    ],
    rules: [
        [/^bc-(.+)$/, ([, color]) => ({ 'border-color': `#${color}` })],
        ['card-shadow', { 'box-shadow': '0 1px 2px -2px #00000029, 0 3px 6px #0000001f, 0 5px 12px 4px #00000017' }],
    ],
    theme: {},
});
