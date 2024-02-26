import { defineStore } from 'pinia';

export const useKeepAliveStore = defineStore('keepAliveStore', {
    state: () => {
        return {
            keepAliveList: [] as string[],
        };
    },
    getters: {
        getkeepAliveList: state => state.keepAliveList,
    },
    actions: {
        setkeepAlive(name: string) {
            const index = this.keepAliveList.findIndex(item => item === name);
            index === -1 && this.keepAliveList.push(name);
        },
        removekeepAlive(name: string) {
            const index = this.keepAliveList.findIndex(item => item === name);
            index !== -1 && this.keepAliveList.splice(index, 1);
        },
    },
});
