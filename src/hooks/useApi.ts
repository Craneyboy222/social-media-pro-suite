import { useState } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = async (config: AxiosRequestConfig) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios(config);
      return response.data;
    } catch (err) {
      setError(err.response ? err.response.data.message : err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { request, loading, error };
};