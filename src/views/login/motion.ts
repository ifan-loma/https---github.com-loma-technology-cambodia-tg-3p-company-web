/*
 * @Author: your name
 * @Date: 2024-07-18 16:31:02
 * @LastEditors: your name
 * @LastEditTime: 2024-07-29 19:12:21
 * @Description:
 * @FilePath: \kk-merchant-web-vue\src\views\login\motion.ts
 */
import { defineComponent, h, resolveDirective, withDirectives } from 'vue';

/** 封装@vueuse/motion动画库中的自定义指令v-motion */
export default defineComponent({
    name: 'Motion',
    props: {
        delay: {
            type: Number,
            default: 50,
        },
    },
    render() {
        const { delay } = this;
        const motion = resolveDirective('motion');
        return withDirectives(
            h(
                'div',
                {},
                {
                    default: () => [this.$slots.default()],
                },
            ),
            [
                [
                    motion,
                    {
                        initial: { opacity: 0, y: 100 },
                        enter: {
                            opacity: 1,
                            y: 0,
                            transition: {
                                delay,
                            },
                        },
                    },
                ],
            ],
        );
    },
});
