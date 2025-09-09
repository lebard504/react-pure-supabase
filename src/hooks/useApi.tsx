import type { AxiosError } from "axios";
import type { UseQueryOptions, UseQueryResult, UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ApiConfig } from "@/types";
import { resolveStrategy } from "@/types/Factory";

export function useApiQuery<TData = any>(
  queryKey: readonly unknown[],
  config: ApiConfig,
  options?: Omit<UseQueryOptions<TData, AxiosError>, "queryKey" | "queryFn">
): UseQueryResult<TData, AxiosError> {
  return useQuery<TData, AxiosError>({
    queryKey,
    queryFn: async () => {
      const strategy = resolveStrategy((config as any).strategy, config);
      return strategy.query<TData>(config);
    },
    ...options,
  });
}

export function useApi<TData = any, TError = AxiosError>(
  options?: UseMutationOptions<TData, TError, ApiConfig>
): UseMutationResult<TData, TError, ApiConfig> {
  return useMutation<TData, TError, ApiConfig>({
    mutationFn: async (cfg: ApiConfig) => {
      const strategy = resolveStrategy((cfg as any).strategy, cfg);
      return strategy.mutate<TData>(cfg);
    },
    ...options,
  });
}