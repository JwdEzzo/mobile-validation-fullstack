import { baseQueryWithReauth } from "@/auth/baseApi";
import { type Order, type Customer } from "@/types/model";
import type {
  SubmitAnotherOrderRequestDto,
  SubmitOrderRequestDto,
} from "@/types/request";
import { createApi } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    submitOrder: builder.mutation<Customer, SubmitOrderRequestDto>({
      query: (requestDto) => ({
        url: "/submit",
        body: requestDto,
        method: "POST",
      }),
      invalidatesTags: [{ type: "Order", id: "LIST" }],
    }),
    submitAnotherOrder: builder.mutation<
      Customer,
      SubmitAnotherOrderRequestDto
    >({
      query: (requestDto) => ({
        url: "/submit/another",
        body: requestDto,
        method: "POST",
      }),
      invalidatesTags: [{ type: "Order", id: "LIST" }],
    }),
    getAllOrders: builder.query<Order[], void>({
      query: () => "/orders",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Order" as const, id })),
              { type: "Order", id: "LIST" },
            ]
          : [{ type: "Order", id: "LIST" }],
    }),
    getOrderByCustomerId: builder.query<Order[], string>({
      query: (id) => `/orders/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Order", id },
        { type: "Order", id: "LIST" },
      ],
    }),
    getOrderById: builder.query<Order, string>({
      query: (id) => `/orders/order-id/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "Order", id },
        { type: "Order", id: "LIST" },
      ],
    }),

    getOrderCountByCustomerName: builder.query<number, string>({
      query: (name) => `/orders/count/${name}`,
      providesTags: (_result, _error, id) => [
        { type: "Order", id },
        { type: "Order", id: "LIST" },
      ],
    }),
    getTotalPricesByCustomerName: builder.query<number, string>({
      query: (name) => `/orders/total/${name}`,
      providesTags: (_result, _error, id) => [
        { type: "Order", id },
        { type: "Order", id: "LIST" },
      ],
    }),
    deleteOrder: builder.mutation<void, string>({
      query: (id) => ({
        url: `/orders/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Order", id: id },
        { type: "Order", id: "LIST" },
      ],
    }),
    updateOrder: builder.mutation<
      void,
      {
        orderId: string;
        requestDto: SubmitAnotherOrderRequestDto;
        phone: string;
      }
    >({
      query: ({ orderId, requestDto }) => ({
        url: `/orders/update/${orderId}`,
        body: requestDto,
        method: "PUT",
      }),
      invalidatesTags: (_result, _error, { orderId }) => [
        { type: "Order", id: orderId },
        { type: "Order", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useSubmitOrderMutation,
  useGetAllOrdersQuery,
  useGetOrderByCustomerIdQuery,
  useGetOrderCountByCustomerNameQuery,
  useGetTotalPricesByCustomerNameQuery,
  useDeleteOrderMutation,
  useSubmitAnotherOrderMutation,
  useUpdateOrderMutation,
  useGetOrderByIdQuery,
} = orderApi;
