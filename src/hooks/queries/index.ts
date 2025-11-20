import {
  useInfiniteQuery,
  type UseInfiniteQueryOptions,
  useMutation,
  type UseMutationOptions,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { gqlClient } from "~/graphql/client";
import type {
  IApiResponse,
  IAppRequest,
  INotSure,
  IWithPagination,
} from "~/types";
import { notify } from "~/utils/appNotification";
import appRequest from "~/utils/appRequest";
import {
  AppNotificationType,
  HttpMethodType,
  type IHttpMethodType,
} from "~/utils/enums";

// ... existing code ...

interface BaseApiOptions {
  url: string;
  params?: Record<string, string | number>;
  config?: Omit<IAppRequest, "method" | "url" | "params">;
}

type UseApiQueryOptions<
  TQueryFnData = unknown,
  TError = Error,
  TData = TQueryFnData
> = UseQueryOptions<TQueryFnData, TError, TData> &
  BaseApiOptions & {
    data?: INotSure;
  };

interface UseApiMutationOptions<T>
  extends UseMutationOptions<IApiResponse<T>, Error, INotSure> {
  url?: string | ((payload?: INotSure) => string);
  params?: Record<string, INotSure>;
  config?: Omit<IAppRequest, "method" | "url" | "params">;
  method?: Exclude<IHttpMethodType, "GET">;
  useDefaultToast?: boolean;
  keys?: string[];
}

interface useAppInfiniteFetchProps
  extends BaseApiOptions,
    Omit<UseInfiniteQueryOptions, "getNextPageParam"> {
  url: string;
  params?: Record<string, INotSure>;
  enabled?: boolean;
}

// GraphQL types
interface UseGqlQueryOptions<
  TData = unknown,
  TVariables = Record<string, unknown>
> extends Omit<UseQueryOptions<TData, Error, TData>, "queryFn"> {
  query: string;
  variables?: TVariables;
}

interface UseGqlMutationOptions<
  TData = unknown,
  TVariables = Record<string, unknown>
> extends UseMutationOptions<TData, Error, TVariables> {
  mutation: string;
  useDefaultToast?: boolean;
  keys?: string[];
}

/**
 * @function useAppQuery
 * @description A custom hook for making API queries using React Query.
 */
export const useAppQuery = <T = unknown>({
  url,
  params,
  config,
  ...queryOptions
}: UseApiQueryOptions<T>) => {
  return useQuery<T, Error>({
    queryFn: async () => {
      const resp = await appRequest<T>({
        url,
        params,
        ...config,
      });

      if (config?.responseType === "blob") {
        return resp as T;
      }

      return resp?.data as T;
    },
    retry: 1,
    ...queryOptions,
  });
};

/**
 * @function useAppMutate
 * @description A custom hook for making API mutations using React Query.
 * @param {UseApiMutationOptions<TResponse>} rest - The options for the mutation.
 * @param {TPayload} payload - The payload for the mutation.
 */
export const useAppMutate = <TResponse, TPayload extends object = object>({
  ...rest
}: UseApiMutationOptions<TResponse>) => {
  const queryClient = useQueryClient();
  const {
    url,
    params,
    config,
    method = HttpMethodType.POST,
    useDefaultToast = true,
    mutationKey,
    ...mutationOptions
  } = rest;

  return useMutation<IApiResponse<TResponse>, Error, TPayload>({
    mutationFn: async (data: TPayload) => {
      let hasPayload = false;

      hasPayload =
        data instanceof FormData
          ? Array.from(data.entries()).length > 0
          : (data && Object.keys(data).length > 0) ||
            Object.values(data).some((value) => value != null);

      const finalUrl =
        typeof url === "function"
          ? (url as (payload?: INotSure) => string)(data as unknown as INotSure)
          : (url as string | undefined);

      if (!finalUrl) throw new Error("No url provided for mutation");

      return await appRequest<TResponse>({
        url: finalUrl,
        method,
        ...(hasPayload ? { data } : {}),
        params,
        ...config,
      });
    },
    onSuccess: (resp, ...rest) => {
      if (useDefaultToast) {
        notify(AppNotificationType.SUCCESS, {
          message: "Success",
          description: resp?.message || "Operation successful",
        });
      }

      mutationKey?.forEach((key) =>
        queryClient.invalidateQueries({ queryKey: [key] })
      );
      // some are using url as key
      if (url && typeof url === "string") {
        queryClient.invalidateQueries({ queryKey: [url] });
      }

      // If user passed their own onSuccess, call it with the full response
      // mutationOptions?.onSuccess?.(resp, variables, context);
      mutationOptions?.onSuccess?.(resp, ...rest);
    },
    ...mutationOptions,
  } as UseMutationOptions<IApiResponse<TResponse>, Error, TPayload>);
};

/**
 * @function useAppInfiniteQuery
 * @description A custom hook for making API queries with infinite scrolling using React Query.
 */

export const useAppInfiniteQuery = <T>({
  ...rest
}: useAppInfiniteFetchProps) => {
  const { url, queryKey, config, params, enabled = true } = rest;
  return useInfiniteQuery<IWithPagination<T>>({
    queryKey: [...queryKey, params],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }) => {
      try {
        const resp = await appRequest<IWithPagination<T>>({
          url,
          params: {
            ...params,
            page: pageParam,
          },
          ...config,
        });

        // Ensure only IWithPagination<T> is returned, never Blob
        if (config?.responseType === "blob") {
          throw new Error(
            "Blob responseType is not supported for infinite queries"
          );
        }

        return resp?.data as IWithPagination<T>;
      } catch (error) {
        throw new Error(`Error fetching data: ${error}`);
      }
    },

    getNextPageParam: (lastPage) => {
      const next = (lastPage as unknown as { next?: unknown })?.next;
      if (next == null) return undefined;

      if (typeof next === "number") return next;

      if (typeof next === "string") {
        const m = next.match(/[?&]page=(\d+)/);
        if (m) {
          const n = Number(m[1]);
          return Number.isFinite(n) ? n : undefined;
        }
        // 2) Try URL parsing for absolute URLs
        try {
          const nextPageParam = new URL(next).searchParams.get("page");
          return nextPageParam ? Number(nextPageParam) : undefined;
        } catch {
          // 3) Fallback: treat as numeric string
          const asNum = Number(next as unknown);
          return Number.isFinite(asNum) ? asNum : undefined;
        }
      }

      return undefined;
    },
    enabled,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

/**
 * @function useGqlQuery
 * @description A custom hook for making GraphQL queries using React Query.
 */
export const useGqlQuery = <TData = unknown, TVariables = unknown>({
  query,
  variables,
  ...queryOptions
}: UseGqlQueryOptions<TData, TVariables>) => {
  return useQuery<TData, Error>({
    queryFn: async () => {
      return await gqlClient.request<TData>(query, variables as object);
    },
    retry: 1,
    ...queryOptions,
  });
};

/**
 * @function useGqlMutate
 * @description A custom hook for making GraphQL mutations using React Query.
 */
export const useGqlMutate = <
  TData = unknown,
  TVariables = Record<string, unknown>
>({
  mutation,
  useDefaultToast = true,
  keys,
  ...mutationOptions
}: UseGqlMutationOptions<TData, TVariables>) => {
  const queryClient = useQueryClient();
  return useMutation<TData, Error, TVariables>({
    mutationFn: async (variables: TVariables) => {
      return await gqlClient.request<TData>(mutation, variables as object);
    },
    onSuccess: (data, ...rest) => {
      if (useDefaultToast) {
        notify(AppNotificationType.SUCCESS, {
          message: "Success",
          description: "Operation successful",
        });
      }

      keys?.forEach((key) =>
        queryClient.invalidateQueries({ queryKey: [key] })
      );

      mutationOptions?.onSuccess?.(data, ...rest);
    },
    ...mutationOptions,
  });
};
