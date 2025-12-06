import { baseQueryWithReauth } from "@/auth/baseApi";
import { type Item } from "@/types/model";
import { type CreateItemRequestDto } from "@/types/request";
import { createApi } from "@reduxjs/toolkit/query/react";

export const itemApi = createApi({
  reducerPath: "itemApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Item"],
  endpoints: (builder) => ({
    createItem: builder.mutation<Item, CreateItemRequestDto>({
      query: (requestDto) => ({
        url: "/items",
        body: requestDto,
        method: "POST",
      }),
      invalidatesTags: [{ type: "Item", id: "LIST" }],
    }),

    getAllItems: builder.query<Item[], void>({
      query: () => "/items",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Item" as const, id })),
              { type: "Item", id: "LIST" },
            ]
          : [{ type: "Item", id: "LIST" }],
    }),
    getItemByName: builder.query<Item, string>({
      query: (name) => `/items/${name}`,
      providesTags: (result, error, id) => [{ type: "Item", id }],
    }),
    getItemById: builder.query<Item, string>({
      query: (id) => `/items/item-id/${id}`,
      providesTags: (result, error, id) => [{ type: "Item", id }],
    }),

    updateItem: builder.mutation<
      Item,
      { itemId: string; requestDto: CreateItemRequestDto }
    >({
      query: ({ itemId, requestDto }) => ({
        url: `/items/${itemId}`,
        method: "PUT",
        body: requestDto,
      }),
      invalidatesTags: (result, error, { itemId }) => [
        { type: "Item", id: itemId },
      ],
    }),
    deleteItem: builder.mutation<Item, string>({
      query: (name) => ({
        url: `/items/${name}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Item", id }],
    }),
  }),
});

export const {
  useCreateItemMutation,
  useGetAllItemsQuery,
  useGetItemByNameQuery,
  useUpdateItemMutation,
  useDeleteItemMutation,
  useGetItemByIdQuery,
} = itemApi;
