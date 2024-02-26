declare module '*.vue' {
    import type { DefineComponent } from 'vue';
    const component: DefineComponent<{}, {}, any>;
    export default component;
}

interface BetterScroll {
    instance: import('@better-scroll/core').BScrollInstance;
}
