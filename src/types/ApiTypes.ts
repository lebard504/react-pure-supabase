import type { SupabaseClient } from "@supabase/supabase-js";

export type HttpMethod = "get" | "post" | "put" | "delete";
export type StrategyName = "auto" | "axios" | "supabase";

export interface AxiosApiConfig {
  url: string;
  method?: HttpMethod;
  data?: Record<string, any>;
  headers?: Record<string, string>;
  params?: Record<string, any>;
}

export type SupabaseOp = "select" | "insert" | "update" | "delete" | "rpc";

export type FilterOp =
  | "eq" | "neq" | "gt" | "lt" | "gte" | "lte"
  | "ilike" | "like" | "in" | "is";

export interface SupabaseFilter {
  column: string;
  op?: FilterOp;
  value?: any;
}

export interface SupabaseApiConfig {
  supabase: {
    client?: SupabaseClient;
    table?: string;
    operation: SupabaseOp;
    select?: string;
    values?: any | any[];
    upsert?: boolean;
    filters?: SupabaseFilter[];
    single?: boolean;
    rpc?: { fn: string; args?: Record<string, any> };
    debug?: boolean;
  };
}

export type ApiConfig =
  | ({ strategy?: StrategyName | ApiStrategy } & AxiosApiConfig)
  | ({ strategy?: StrategyName | ApiStrategy } & SupabaseApiConfig);

export interface ApiStrategy {
  query<TData = any>(cfg: ApiConfig): Promise<TData>;
  mutate<TData = any>(cfg: ApiConfig): Promise<TData>;
}