import { trpc } from "@/providers/trpc";
import { useCallback, useMemo } from "react";

export function useAdminAuth() {
  const utils = trpc.useUtils();

  const {
    data: user,
    isLoading,
    error,
    refetch,
  } = trpc.adminAuth.me.useQuery(undefined, {
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  const logoutMutation = trpc.adminAuth.logout.useMutation({
    onSuccess: async () => {
      await utils.invalidate();
      window.location.reload();
    },
  });

  const loginMutation = trpc.adminAuth.login.useMutation({
    onSuccess: async () => {
      await utils.invalidate();
      refetch();
    },
  });

  const logout = useCallback(
    () => logoutMutation.mutate(),
    [logoutMutation]
  );

  const login = useCallback(
    (username: string, password: string) =>
      loginMutation.mutate({ username, password }),
    [loginMutation]
  );

  return useMemo(
    () => ({
      user: user ?? null,
      isAuthenticated: !!user,
      isLoading: isLoading || logoutMutation.isPending || loginMutation.isPending,
      error: error || loginMutation.error,
      logout,
      login,
      refresh: refetch,
    }),
    [user, isLoading, logoutMutation.isPending, loginMutation, error, logout, login, refetch]
  );
}
