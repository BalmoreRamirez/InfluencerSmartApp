// BroadcastChannel stub — not available in jsdom
if (typeof globalThis.BroadcastChannel === 'undefined') {
  (globalThis as any).BroadcastChannel = class {
    onmessage: any = null;
    constructor(_name: string) {}
    postMessage(_data: any) {
      // no-op
    }
    close() {}
  };
}
