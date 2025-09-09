import { useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { supabasePersistent, supabaseEphemeral } from "@/lib/supabaseClient";

const GRACE_MS = 1800;

export default function RequireAuth({ children }: { children: JSX.Element }) {
  const [checking, setChecking] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [bootAt] = useState<number>(() => Date.now());
  const location = useLocation();

  const lsToken = useMemo(() => localStorage.getItem("access_token"), []);
  const ssToken = useMemo(() => sessionStorage.getItem("access_token"), []);
  const hasAnyToken = !!(lsToken || ssToken);

  useEffect(() => {
    let unsub1: (() => void) | null = null;
    let unsub2: (() => void) | null = null;
    (async () => {
      try {
        const [{ data: p }, { data: e }] = await Promise.all([
          supabasePersistent.auth.getSession(),
          supabaseEphemeral.auth.getSession(),
        ]);

        const initial = p.session ?? e.session ?? null;
        setSession(initial);
      } 
      catch (err) {
        console.error("[RequireAuth] getSession error", err);
      } 
      finally {
        setChecking(false);
      }

      const s1 = supabasePersistent.auth.onAuthStateChange((ev, s) => {
        setSession(s ?? null);
      });
      const s2 = supabaseEphemeral.auth.onAuthStateChange((ev, s) => {
        setSession(s ?? null);
      });

      unsub1 = () => s1.data.subscription.unsubscribe();
      unsub2 = () => s2.data.subscription.unsubscribe();
    })();

    return () => {
      unsub1?.();
      unsub2?.();
    };
  }, [lsToken, ssToken]);

  const withinGrace = !session && hasAnyToken && Date.now() - bootAt < GRACE_MS;

  if (checking || withinGrace) {
    return null; 
  }

  if (!session) {
    console.warn("[RequireAuth] no session -> redirect login");
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}