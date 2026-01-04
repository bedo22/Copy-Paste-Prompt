import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useUser() {
  const { data, isLoading, error } = useQuery({
    queryKey: [api.users.me.path],
    queryFn: async () => {
      const res = await fetch(api.users.me.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch user");
      return api.users.me.responses[200].parse(await res.json());
    },
    retry: false,
  });

  return {
    user: data,
    isLoading,
    isError: !!error,
  };
}
