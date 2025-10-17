import { useQuery } from '@tanstack/react-query';
import { api, queryBuilder } from '../services';

// Helper function to prepare parameters for the query key
function sanitizeParams(params) {
  if (!params) return params;

  const replacer = (_key, value) => {
    if (value instanceof Date) return value.toISOString();
    if (typeof value === 'function') return undefined;
    if (typeof value === 'bigint') return value.toString();
    return value;
  };

  return JSON.parse(JSON.stringify(params, replacer));
}

// Fetching function, responsible only for the API call
async function getAll({ queryKey, signal }) {
  try {
    const [, { url, params }] = queryKey;
    const res = await api.get(
      queryBuilder(url, params),
      { signal }
    );
    return res.data;
  } catch (error) {
    // if (error.response) {
    //   throw new Error(`API Error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
    // }
    throw error.response;
  }
}

/**
 * A custom hook to simplify common API GET requests using TanStack Query.
 * @param {string} name - A unique name for the query key.
 * @param {string} url - The API endpoint URL.
 * @param {object} [params={}] - Optional URL parameters.
 * @param {object} [queryOptions={}] - Optional useQuery options.
 */
function useGet({ name, url, params = {}, queryOptions = {} }) {
  const safeParams = sanitizeParams(params);
  const result = useQuery({
    queryKey: [name, { url, params: safeParams }],
    queryFn: getAll,
    // Sensible defaults, can be overridden by queryOptions
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 1000,
    // Merge user-provided options to allow overriding defaults
    ...queryOptions,
  });
  return result;
}

export default useGet;
