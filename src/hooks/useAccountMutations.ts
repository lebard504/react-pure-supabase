import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Account } from "@/types";

export function useAccountMutations() {
  const qc = useQueryClient();

  const create = useMutation({
    mutationFn: async (payload: Omit<Account, "id" | "created_at">) => {
      await new Promise(r => setTimeout(r, 250));
      const item: Account = {
        ...payload,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
      };
      return item;
    },
    onSuccess: (created) => {
      qc.setQueryData<Account[]>(["accounts"], (prev) => (prev ? [created, ...prev] : [created]));
    },
  });

  const update = useMutation({
    mutationFn: async (payload: Partial<Account> & { id: string }) => {
      await new Promise(r => setTimeout(r, 250));
      return payload;
    },
    onSuccess: (patch) => {
      qc.setQueryData<Account[]>(["accounts"], (prev) =>
        prev ? prev.map(a => (a.id === patch.id ? { ...a, ...patch } as Account : a)) : prev
      );
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      await new Promise(r => setTimeout(r, 250));
      return id;
    },
    onSuccess: (id) => {
      qc.setQueryData<Account[]>(["accounts"], (prev) => prev?.filter(a => a.id !== id) ?? []);
    },
  });

  return { create, update, remove };
}