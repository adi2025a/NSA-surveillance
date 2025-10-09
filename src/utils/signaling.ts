// utils/signaling.ts
export class SignalingClient {
  private socket: WebSocket;
  private handlers: { [key: string]: (data: any) => void } = {};

  constructor(url: string) {
    this.socket = new WebSocket(url);

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const handler = this.handlers[data.type];
      if (handler) handler(data);
    };
  }

  send(type: string, payload: any) {
    this.socket.send(JSON.stringify({ type, ...payload }));
  }

  on(type: string, callback: (data: any) => void) {
    this.handlers[type] = callback;
  }
}
