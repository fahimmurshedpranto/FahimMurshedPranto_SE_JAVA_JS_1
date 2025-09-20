import { baseAPI } from "@/redux/baseAPI";

export const productsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    addProduct: builder.mutation({
      query: (productinfo) => ({
        url: "/CreateProduct",
        method: "POST",
        data: productinfo,
      }),
      invalidatesTags: ["PRODUCTS"],
    }),
    getProducts: builder.query({
      query: () => ({
        url: "/GetProducts",
        method: "GET",
      }),
      providesTags: ["PRODUCTS"],
      transformResponse: (response) => response.data,
    }),
    getSingleProduct: builder.query({
      query: ({ id }) => ({
        url: `/SingleProduct/${id}`,
        method: "GET",
      }),
      providesTags: ["PRODUCTS"],
      transformResponse: (response) => response.data,
    }),
    updateProduct: builder.mutation({
      query: ({ id, productinfo }) => ({
        url: `/UpdateProduct/${id}`,
        method: "PUT",
        data: productinfo,
      }),
      invalidatesTags: ["PRODUCTS"],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/DeleteProduct/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PRODUCTS"],
    }),
  }),
});

export const {
  useAddProductMutation,
  useGetProductsQuery,
  useGetSingleProductQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsAPI;
