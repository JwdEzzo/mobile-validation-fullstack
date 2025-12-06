import { baseQueryWithReauth } from "@/auth/baseApi";
import type { Customer } from "@/types/model";
import type { UpdateCustomerRequestDto } from "@/types/request";
import { createApi } from "@reduxjs/toolkit/query/react";

export const customerApi = createApi({
  reducerPath: "customerApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Customer"],
  endpoints: (builder) => ({
    getAllCustomers: builder.query<Customer[], void>({
      query: () => "/customers",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Customer" as const, id })),
              { type: "Customer", id: "LIST" },
            ]
          : [{ type: "Customer", id: "LIST" }],
    }),
    getCustomerByPhone: builder.query<Customer, string>({
      query: (phone) => `/customers/${phone}`,
      providesTags: (result, error, id) => [
        { type: "Customer", id },
        { type: "Customer", id: "LIST" },
      ],
    }),
    updateCustomer: builder.mutation<
      void,
      { customerId: string; data: UpdateCustomerRequestDto }
    >({
      query: ({ customerId, data }) => ({
        url: `/customers/${customerId}`,
        body: data,
        method: "PUT",
      }),
      invalidatesTags: (result, error, { customerId, data }) => [
        { type: "Customer", id: customerId },
        { type: "Customer", id: data.phone },
        { type: "Customer", id: "LIST" },
      ],
    }),
    deleteCustomer: builder.mutation<Customer, string>({
      query: (id) => ({
        url: `/customers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Customer", id: id }],
    }),
  }),
});

export const {
  useGetAllCustomersQuery,
  useGetCustomerByPhoneQuery,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
} = customerApi;
