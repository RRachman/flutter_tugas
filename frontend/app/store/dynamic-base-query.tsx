import { getSession } from 'next-auth/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const DynamicBaseQuery = async (args: any, api: any, extraOptions: any) => {
  const session = await getSession();

  // LOGIKA SIMPEL: Kalau di server panggil 'backend', kalau di browser panggil 'localhost'
  const baseUrl = typeof window === 'undefined' ? 'http://backend:8081/api' : 'http://localhost:8081/api';

  return fetchBaseQuery({
    baseUrl: baseUrl, // <--- Pakai variabel di atas
    prepareHeaders: (headers) => {
      if (session?.access) {
        headers.set('Authorization', `Bearer ${session.access}`);
      }
      return headers;
    },
  })(args, api, extraOptions);
};

export default DynamicBaseQuery;
