<template>
    <div
        class="admin-tab__chrome-tab"
        :class="{ 'admin-tab__chrome-tab--active': isActive, 'admin-tab__chrome-tab--hover': isHover }"
        @mouseenter="setTrue"
        @mouseleave="setFalse">
        <div class="admin-tab__chrome-tab__bg">
            <svg-radius-bg
                :dark-mode="theme.darkMode"
                :is-active="isActive"
                :is-hover="isHover"
                :primary-color="themeVars.tabColor"
                :bg-color="[themeVars.tabColor, themeVars.tabColor]"
                :hover-bg-color="[themeVars.hoverColor, themeVars.hoverColor]"
                :mix-color="[themeVars.hoverColor, themeVars.hoverColor]"
                :mix-ratio="mixRatio" />
        </div>
        <span class="admin-tab__chrome-tab__slot">
            <slot></slot>
        </span>
        <div v-if="closable" class="admin-tab__chrome-tab__icon">
            <icon-close :is-active="isActive" :active-color="themeVars.primaryColor" @click="handleClose" />
        </div>
        <div
            class="admin-tab__chrome-tab__divider"
            :class="{
                'admin-tab__chrome-tab__divider--hide': isHover || isActive,
                'admin-tab__chrome-tab__divider--dark': theme.darkMode,
            }"></div>
    </div>
</template>

<script setup lang="ts">
    import { useBoolean } from '@/hooks';
    import { useThemeStore } from '@/store';
    import { CssRender } from 'css-render';
    import { useThemeVars } from 'naive-ui';
    import { IconClose, SvgRadiusBg } from './components';
    const theme = useThemeStore();

    defineOptions({ name: 'ChromeTab' });

    const themeVars = useThemeVars();
    console.log(themeVars);

    /** 填充颜色： [默认颜色, 暗黑主题颜色] */
    type FillColor = [string, string];

    /** 混合比例：[默认, 暗黑] */
    type MixRatio = [number, number];

    interface Props {
        /** 暗黑模式 */
        darkMode?: boolean;
        /** 激活状态 */
        isActive?: boolean;
        /** 主题颜色 */
        primaryColor?: string;
        /** 是否显示关闭图标 */
        closable?: boolean;
        /** 背景颜色 */
        bgColor?: FillColor;
        /** 悬浮时的背景颜色 */
        hoverBgColor?: FillColor;
        /** 激活状态时的混合颜色 */
        mixColor?: FillColor;
        /** 混合比例(主题颜色的占比) */
        mixRatio?: MixRatio;
    }

    withDefaults(defineProps<Props>(), {
        darkMode: false,
        isActive: false,
        primaryColor: '',
        closable: true,
        bgColor: () => ['', ''],
        hoverBgColor: () => ['', ''],
        mixColor: () => ['', ''],
        mixRatio: () => [0.5, 0.5],
    });

    interface Emits {
        /** 点击关闭图标 */
        (e: 'close'): void;
    }

    const emit = defineEmits<Emits>();

    const { bool: isHover, setTrue, setFalse } = useBoolean();

    function handleClose(e: MouseEvent) {
        e.stopPropagation();
        emit('close');
    }

    const { c } = CssRender();
    const style = c(
        '.admin-tab__chrome-tab',
        {
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            height: '34px',
            paddingLeft: '24px',
            paddingRight: '18px',
            marginRight: '-18px',
            cursor: 'pointer',
        },
        [
            c('&--active', {
                zIndex: 10,
            }),
            c('&--hover', {
                zIndex: 9,
            }),
            c('&__bg', {
                position: 'absolute',
                left: 0,
                bottom: 0,
                width: '100%',
                height: '100%',
                overflow: 'hidden',
            }),
            c('&__slot', {
                position: 'relative',
                zIndex: 2,
                whiteSpace: 'nowrap',
            }),
            c('&__icon', {
                paddingLeft: '10px',
            }),
            c(
                '&__divider',
                {
                    position: 'absolute',
                    right: '7.5px',
                    zIndex: 2,
                    width: '1px',
                    height: '16px',
                    backgroundColor: '#1f2225',
                    opacity: 1,
                    transition: 'opacity 0.3s ease-in-out',
                },
                [
                    c('&--hide', {
                        opacity: 0,
                    }),
                    c('&--dark', {
                        backgroundColor: 'rgba(255,255,255,0.2) !important',
                    }),
                ],
            ),
        ],
    );
    style.render();
    style.mount();
</script>
