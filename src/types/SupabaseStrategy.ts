import type { ApiConfig, ApiStrategy, SupabaseApiConfig, SupabaseFilter } from "./ApiTypes";
import { supabaseEphemeral, supabasePersistent } from "@/lib/supabaseClient";

const OP = {
  SELECT: "select",
  INSERT: "insert",
  UPDATE: "update",
  DELETE: "delete",
  RPC: "rpc",
} as const;

const FILTER = {
  EQ: "eq",
  NEQ: "neq",
  GT: "gt",
  LT: "lt",
  GTE: "gte",
  LTE: "lte",
  ILIKE: "ilike",
  LIKE: "like",
  IN: "in",
  IS: "is",
} as const;

type FilterKey = keyof typeof FILTER;

async function pickActiveSupabaseClient(explicit?: any) {
  if (explicit) return explicit;
  const [eSess, pSess] = await Promise.all([
    supabaseEphemeral.auth.getSession(),
    supabasePersistent.auth.getSession(),
  ]);
  if (eSess.data.session) return supabaseEphemeral;
  if (pSess.data.session) return supabasePersistent;
  return supabasePersistent;
}

function applyOneFilter(qb: any, f: SupabaseFilter) {
  const op = (f.op ?? FILTER.EQ) as (typeof FILTER)[FilterKey];

  switch (op) {
    case FILTER.IN:
      return Array.isArray(f.value) ? qb.in(f.column, f.value) : qb;
    case FILTER.ILIKE:
      return qb.ilike(f.column, f.value);
    case FILTER.LIKE:
      return qb.like(f.column, f.value);
    case FILTER.IS:
      return qb.is(f.column, f.value);
    case FILTER.EQ:
    case FILTER.NEQ:
    case FILTER.GT:
    case FILTER.LT:
    case FILTER.GTE:
    case FILTER.LTE:
      return qb[op](f.column, f.value);
    default:
      return qb.eq(f.column, f.value);
  }
}

function applyFilters(qb: any, filters?: SupabaseFilter[]) {
  if (!filters?.length) return qb;
  let acc = qb;
  for (const f of filters) acc = applyOneFilter(acc, f);
  return acc;
}

export class SupabaseStrategy implements ApiStrategy {
  private async getClient(c: SupabaseApiConfig["supabase"]) {
    return pickActiveSupabaseClient(c.client);
  }

  async query<TData = any>(cfg: ApiConfig): Promise<TData> {
    const { supabase } = cfg as SupabaseApiConfig;
    const client = await this.getClient(supabase);

    if (supabase.debug) {
      const sess = await client.auth.getSession();
      console.log("[Supabase] uid:", sess.data.session?.user?.id);
    }

    switch (supabase.operation) {
      case OP.RPC: {
        const { data, error } = await client.rpc(
          supabase.rpc?.fn as string,
          supabase.rpc?.args ?? {}
        );
        if (supabase.debug) console.log("[Supabase] rpc:", { fn: supabase.rpc?.fn, error, data });
        if (error) throw error;
        return data as TData;
      }

      case OP.SELECT: {
        let qb = client
          .from(supabase.table as string)
          .select(supabase.select ?? "*", { count: "exact" });

        qb = applyFilters(qb, supabase.filters);

        if (supabase.single) {
          const { data, error, count } = await qb.single();
          if (supabase.debug) {
            console.log("[Supabase] select single:", {
              table: supabase.table,
              count,
              error,
              data,
            });
          }
          if (error) throw error;
          return data as TData;
        }

        const { data, error, count } = await qb;
        if (supabase.debug) {
          console.log("[Supabase] select:", { table: supabase.table, count, error, data });
        }
        if (error) throw error;
        return (data ?? []) as TData;
      }

      default:
        throw new Error("Supabase query requiere 'select' | 'rpc'");
    }
  }

  async mutate<TData = any>(cfg: ApiConfig): Promise<TData> {
    const { supabase } = cfg as SupabaseApiConfig;
    const client = await this.getClient(supabase);

    switch (supabase.operation) {
      case OP.INSERT: {
        const { data, error } = await client
          .from(supabase.table as string)
          .insert(supabase.values)
          .select();
        if (supabase.debug) console.log("[Supabase] insert:", { table: supabase.table, error, data });
        if (error) throw error;
        return data as TData;
      }
      case OP.UPDATE: {
        let qb = client.from(supabase.table as string).update(supabase.values);
        qb = applyFilters(qb, supabase.filters);
        const { data, error } = await qb.select();
        if (supabase.debug) console.log("[Supabase] update:", { table: supabase.table, error, data });
        if (error) throw error;
        return data as TData;
      }
      case OP.DELETE: {
        let qb = client.from(supabase.table as string).delete();
        qb = applyFilters(qb, supabase.filters);
        const { data, error } = await qb.select();
        if (supabase.debug) console.log("[Supabase] delete:", { table: supabase.table, error, data });
        if (error) throw error;
        return data as TData;
      }
      case OP.RPC: {
        const { data, error } = await client.rpc(
          supabase.rpc?.fn as string,
          supabase.rpc?.args ?? {}
        );
        if (supabase.debug) console.log("[Supabase] rpc mutate:", { fn: supabase.rpc?.fn, error, data });
        if (error) throw error;
        return data as TData;
      }
      default:
        throw new Error("Supabase mutate requiere 'insert' | 'update' | 'delete' | 'rpc'");
    }
  }
}