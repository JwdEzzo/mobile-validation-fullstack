import type { LoginRequestDto, ManagerLoginRequestDto } from "@/types/request";
import type {
  CustomerLoginResponseDto,
  ManagerLoginResponseDto,
} from "@/types/response";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface AuthState {
  token: string | null;
  phone: string | null;
  username: string | null;
  role: string | null;
  isAuthenticated: boolean;
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:8081/api/auth",
  }),
  endpoints(builder) {
    return {
      login: builder.mutation<CustomerLoginResponseDto, LoginRequestDto>({
        query: (credentials) => ({
          url: "/login",
          method: "POST",
          body: credentials,
        }),
      }),
      managerLogin: builder.mutation<
        ManagerLoginResponseDto,
        ManagerLoginRequestDto
      >({
        query: (credentials) => ({
          url: "/manager/login",
          method: "POST",
          body: credentials,
        }),
      }),
    };
  },
});

export const { useLoginMutation, useManagerLoginMutation } = authApi;
