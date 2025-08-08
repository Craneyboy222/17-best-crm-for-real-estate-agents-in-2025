import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export const useApi = <T>(url: string, options?: AxiosRequestConfig) => {
  const [state, setState] = useState<ApiState<T>>({ data: null, error: null, loading: true });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios(url, options);
        setState({ data: response.data, error: null, loading: false });
      } catch (error: any) {
        setState({ data: null, error: error.message, loading: false });
      }
    };

    fetchData();
  }, [url]);

  return state;
};