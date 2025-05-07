//store/services/resumesApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from './../index';
import { IResume, ResumeStatus } from '../../models/Resume';

export const resumesApi = createApi({
  reducerPath: 'resumesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/resumes',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Resume'],
  endpoints: (builder) => ({
    getResumesByJobId: builder.query<IResume[], string>({
      query: (jobId) => `/job/${jobId}`,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: 'Resume' as const, id: _id as string })),
              { type: 'Resume', id: 'LIST' },
            ]
          : [{ type: 'Resume', id: 'LIST' }],
    }),
    getResumeById: builder.query<IResume, string>({
      query: (id) => `/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Resume', id }],
    }),
    uploadResume: builder.mutation<
      IResume,
      FormData
    >({
      query: (formData) => ({
        url: '/',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: [{ type: 'Resume', id: 'LIST' }],
    }),
    updateResumeStatus: builder.mutation<
      IResume,
      { id: string; status: ResumeStatus }
    >({
      query: ({ id, status }) => ({
        url: `/${id}/status`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Resume', id }],
    }),
    addResumeNote: builder.mutation<
      IResume,
      { id: string; note: string }
    >({
      query: ({ id, note }) => ({
        url: `/${id}/notes`,
        method: 'POST',
        body: { note },
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Resume', id }],
    }),
  }),
});

export const {
  useGetResumesByJobIdQuery,
  useGetResumeByIdQuery,
  useUploadResumeMutation,
  useUpdateResumeStatusMutation,
  useAddResumeNoteMutation,
} = resumesApi;