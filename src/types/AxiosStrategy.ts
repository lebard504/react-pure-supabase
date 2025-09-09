import { api } from "@/lib/axiosInstance";
import type { ApiConfig, ApiStrategy, AxiosApiConfig } from "./ApiTypes";
import type { AxiosInstance } from "axios";

function chooseAxiosInstance(url: string): AxiosInstance {
  if (url.includes("/graphql") || url.startsWith("/api-app-core")) return api;
  return api;
}

export class AxiosStrategy implements ApiStrategy {
  async query<TData = any>(cfg: ApiConfig): Promise<TData> {
    const c = cfg as AxiosApiConfig;
    const inst = chooseAxiosInstance(c.url);
    const res = await inst.request({
      url: c.url,
      method: c.method ?? "get",
      params: c.params,
      data: c.data,
      headers: c.headers,
    });
    return res.data as TData;
  }

  async mutate<TData = any>(cfg: ApiConfig): Promise<TData> {
    const c = cfg as AxiosApiConfig;
    const inst = chooseAxiosInstance(c.url);
    const res = await inst.request({
      url: c.url,
      method: c.method ?? "post",
      params: c.params,
      data: c.data,
      headers: c.headers,
    });
    return res.data as TData;
  }
}