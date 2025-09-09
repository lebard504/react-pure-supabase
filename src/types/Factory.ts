import type {
  ApiConfig,
  ApiStrategy,
  StrategyName,
  SupabaseApiConfig,
  AxiosApiConfig,
} from "./ApiTypes";
import { AxiosStrategy } from "./AxiosStrategy";
import { SupabaseStrategy } from "./SupabaseStrategy";

export function resolveStrategy(
  s?: StrategyName | ApiStrategy,
  cfg?: ApiConfig
): ApiStrategy {
  switch (s) {
    case "axios":
      return new AxiosStrategy();
    case "supabase":
      return new SupabaseStrategy();
    case "auto":
    default: {
      if ((cfg as SupabaseApiConfig)?.supabase) {
        return new SupabaseStrategy();
      }
      if ((cfg as AxiosApiConfig)?.url) {
        return new AxiosStrategy();
      }
      return new AxiosStrategy();
    }
  }
}