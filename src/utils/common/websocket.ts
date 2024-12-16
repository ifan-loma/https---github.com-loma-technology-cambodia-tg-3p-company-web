interface SocketOptions {
    //心跳间隔
    heartBeatInterval?: number;
    //超时重传
    reconnectInterval?: number;
    //最大重传次数
    maxReconnectAttempts?: number;
}

class Socket {
    //路径
    url: string;
    ws: WebSocket | null = null;
    opts: SocketOptions;
    //重传次数
    reconnectAttempts: number = 0;
    listeners: { [key: string]: Function[] } = {};
    //心跳间隔
    heartBeatInterval: number | null = null;
    //构造函数
    constructor(url: string, opts: SocketOptions = {}) {
        this.url = url;
        this.opts = {
            //心跳间隔
            heartBeatInterval: 10000,
            //超时重传
            reconnectInterval: 5000,
            //最大重传次数
            maxReconnectAttempts: 5,
            ...opts,
        };
        this.init();
    }

    //初始化
    init() {
        this.ws = new WebSocket(this.url);
        this.ws.onopen = this.onOpen.bind(this);
        this.ws.onmessage = this.onMessage.bind(this);
        this.ws.onerror = this.onError.bind(this);
        this.ws.onclose = this.onClose.bind(this);
    }

    //打开
    onOpen(event: Event) {
        this.reconnectAttempts = 0;
        this.startHeartBeat();
        this.emit('open', event);
    }

    //收到websocket消息
    onMessage(event: MessageEvent) {
        this.emit('message', event.data);
    }

    //错误
    onError(event: Event) {
        console.log('websocket Error', event);
        this.emit('error', event);
    }

    //重连逻辑中，在连接失败后自动重新连接
    onClose(event: CloseEvent) {
        console.log('websocket Closed', event);
        this.stopHeartBeat();
        this.emit('colse', event);
        //重连逻辑中，在连接失败后自动重新连接，但会限制重连的次数和每次重连的间隔时间
        if (this.opts.maxReconnectAttempts !== 0 && this.reconnectAttempts < this.opts.maxReconnectAttempts!) {
            setTimeout(() => {
                this.reconnectAttempts++;
                this.init();
            }, this.opts.reconnectInterval);
        }
    }

    //开始心跳检测
    startHeartBeat() {
        if (!this.opts.heartBeatInterval) return;
        this.heartBeatInterval = window.setInterval(() => {
            if (this.ws?.readyState === WebSocket.OPEN) {
                this.ws.send('PING');
            }
        }, this.opts.heartBeatInterval);
    }

    //停止心跳检测
    stopHeartBeat() {
        if (this.heartBeatInterval) {
            clearInterval(this.heartBeatInterval);
            this.heartBeatInterval = null;
        }
    }

    //发送消息
    send(data: string) {
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(data);
        } else {
            console.error('websocket is not open.Cannot send:', data);
        }
    }

    //事件监听器注册功能的实现
    on(event: string, callback: Function) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }

    //从事件监听器中移除
    off(event: string) {
        if (this.listeners[event]) {
            delete this.listeners[event];
        }
    }

    //在事件监听器中触发一个事件
    emit(event: string, data: any) {
        this.listeners[event]?.forEach(callback => callback(data));
    }
}

export function useSocket(url: string, opts?: SocketOptions) {
    const socket = new Socket(url, opts);

    onUnmounted(() => {
        socket.off('open');
        socket.off('message');
        socket.off('error');
        socket.off('close');
        socket.ws?.close(); //关闭websocket连接
    });

    return {
        socket,
        send: socket.send.bind(socket),
        on: socket.on.bind(socket),
        off: socket.off.bind(socket),
    };
}
