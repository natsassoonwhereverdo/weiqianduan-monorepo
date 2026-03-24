import { ref } from 'vue';
import axios, { AxiosRequestConfig, AxiosError } from 'axios';

export interface UseFetchOptions {
  immediate?: boolean;
  method?: AxiosRequestConfig['method'];
}

export function useFetch<T>(
  url: string,
  options: UseFetchOptions = {}
) {
  const { immediate = false, method = 'get' } = options;

  const data = ref<T | null>(null);
  const loading = ref(false);
  const error = ref<Error | null>(null);

  let abortController: AbortController | null = null;

  const execute = async (overrideUrl?: string, overrideMethod?: AxiosRequestConfig['method']) => {
    // Cancel previous request if exists
    if (abortController) {
      abortController.abort();
    }

    abortController = new AbortController();
    loading.value = true;
    error.value = null;

    try {
      const res = await axios(overrideUrl ?? url, {
        method: overrideMethod ?? method,
        signal: abortController.signal,
      });
      data.value = res.data;
    } catch (err) {
      if (err instanceof Error && err.name === 'CanceledError') {
        // Request was cancelled, don't set error
        return;
      }
      error.value = err as Error;
    } finally {
      loading.value = false;
    }
  };

  if (immediate) {
    execute();
  }

  return {
    data,
    loading,
    error,
    execute,
  };
}
