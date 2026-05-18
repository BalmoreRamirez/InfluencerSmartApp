import mockApi from '../../shared/services/mockApi';

export default function useApi() {
  // This wrapper allows switching between mockApi and a real API client later.
  const api = mockApi;

  const withLogging = (fnName: string, fn: Function) => {
    return async (...args: any[]) => {
      try {
        // console.debug(`[api] ${fnName}`, ...args);
        const res = await (fn as any)(...args);
        return res;
      } catch (err) {
        console.error(`[api] error ${fnName}`, err);
        throw err;
      }
    };
  };

  const wrapper: any = {};
  Object.keys(api).forEach((k) => {
    wrapper[k] = withLogging(k, (api as any)[k]);
  });

  return wrapper as typeof mockApi;
}
