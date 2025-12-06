import type { LoginRequestDto } from "@/types/request";
import type { LoginResponseDto } from "@/types/response";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface AuthState {
  token: string | null;
  phone: string | null;
  isAuthenticated: boolean;
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8081/api/auth",
  }),
  endpoints(builder) {
    return {
      login: builder.mutation<LoginResponseDto, LoginRequestDto>({
        query: (credentials) => ({
          url: "/login",
          method: "POST",
          body: credentials,
        }),
      }),
    };
  },
});

export const { useLoginMutation } = authApi;
