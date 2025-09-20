import { baseAPI } from "@/redux/baseAPI";

export const authApi = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (userInfo) => ({
        url: "/UserRegistration",
        method: "POST",
        data: userInfo,
      }),
    }),
    login: builder.mutation({
      query: (userInfo) => ({
        url: "/UserSignIn",
        method: "POST",
        data: userInfo,
      }),
    }),
    fetchUser: builder.query({
      query: () => ({
        url: "/CheckUser",
        method: "GET",
      }),
      providesTags: ["USER"],
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/UserLogOut",
        method: "POST",
      }),
      invalidatesTags: ["USER"],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useFetchUserQuery,
  useLogoutMutation,
} = authApi;
