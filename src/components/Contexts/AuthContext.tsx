import { createContext, useContext, useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabasePersistent, supabaseEphemeral } from "@/lib/supabaseClient";

type AuthCtx = {
  session: Session | null;
  user: User | null;
  loading: boolean;
};
const Ctx = createContext<AuthCtx>({ session: null, user: null, loading: true });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let un1: (() => void) | null = null;
    let un2: (() => void) | null = null;

    (async () => {
      const [{ data: p }, { data: e }] = await Promise.all([
        supabasePersistent.auth.getSession(),
        supabaseEphemeral.auth.getSession(),
      ]);
      const s = p.session ?? e.session ?? null;
      setSession(s);
      setUser(s?.user ?? null);
      setLoading(false);

      const a = supabasePersistent.auth.onAuthStateChange((_ev, s2) => {
        setSession(s2 ?? null);
        setUser(s2?.user ?? null);
      });
      const b = supabaseEphemeral.auth.onAuthStateChange((_ev, s2) => {
        setSession(s2 ?? null);
        setUser(s2?.user ?? null);
      });
      un1 = () => a.data.subscription.unsubscribe();
      un2 = () => b.data.subscription.unsubscribe();
    })();

    return () => {
      un1?.();
      un2?.();
    };
  }, []);

  return <Ctx.Provider value={{ session, user, loading }}>{children}</Ctx.Provider>;
}

export const useAuthContext = () => useContext(Ctx);