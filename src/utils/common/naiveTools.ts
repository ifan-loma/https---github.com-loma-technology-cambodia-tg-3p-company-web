import * as NaiveUI from 'naive-ui';

export function setupNaiveDiscreteApi() {
    const { message, dialog, notification, loadingBar } = NaiveUI.createDiscreteApi(['message', 'dialog', 'notification', 'loadingBar'], {
        messageProviderProps: { max: 1, duration: 1000 },
    });

    window.$loadingBar = loadingBar;
    window.$notification = notification;
    window.$message = message;
    window.$dialog = dialog;
}
