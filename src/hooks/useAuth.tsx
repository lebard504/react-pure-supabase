import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { supabasePersistent, supabaseEphemeral } from '../lib/supabaseClient';
import { useDarkMode } from "@/hooks/useDarkMode";

interface LoginCredentials {
  lang: string;
  player_id: string;
  username: string;
  password: string;
}
interface LoginVars extends LoginCredentials {
  remember?: boolean;
}

export const useAuth = () => {
  const navigate = useNavigate();
  const { reset } = useDarkMode();

  const loginMutation = useMutation({
    mutationFn: async (vars: LoginVars) => {
      const client = vars.remember ? supabasePersistent : supabaseEphemeral;
      const { data, error } = await client.auth.signInWithPassword({
        email: vars.username,
        password: vars.password,
      });
      if (error) throw error;
      return { data, client };
    },
    onSuccess: ({ data, client }) => {
      const { session, user } = data;
      if (session?.access_token) {
        const storage = client === supabaseEphemeral ? sessionStorage : localStorage;
        storage.setItem('access_token', session.access_token);
      }
      if (user) {
        const userData = JSON.stringify({
          id: user.id,
          email: user.email,
          name: user.user_metadata?.name ?? user.email,
          profileImage: user.user_metadata?.avatar_url ?? null,
        });
        localStorage.setItem('user_data', userData);
      }
      navigate('/dashboard', { replace: true });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await Promise.all([
        supabasePersistent.auth.signOut({ scope: 'global' }),
        supabaseEphemeral.auth.signOut({ scope: 'global' }),
      ]);
    },
    onSettled: () => {
      try {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user_data');
        sessionStorage.removeItem('access_token');
      } catch {}
      reset();
      navigate('/login', { replace: true });
    },
  });

  return {
    login: loginMutation.mutateAsync,
    isLoading: loginMutation.isPending,
    error: loginMutation.error,
    logout: logoutMutation.mutate,
  };
};