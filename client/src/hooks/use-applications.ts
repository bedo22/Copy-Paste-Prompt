import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertApplication } from "@shared/routes";

export function useCreateApplication() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertApplication) => {
      const validated = api.applications.create.input.parse(data);
      const res = await fetch(api.applications.create.path, {
        method: api.applications.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
           const error = api.applications.create.responses[400].parse(await res.json());
           throw new Error(error.message);
        }
        if (res.status === 401) throw new Error("Please login to apply");
        throw new Error("Failed to submit application");
      }
      return api.applications.create.responses[201].parse(await res.json());
    },
  });
}

export function useJobApplicants(jobId: string) {
  return useQuery({
    queryKey: [api.applications.list.path, jobId],
    queryFn: async () => {
      const url = buildUrl(api.applications.list.path, { jobId });
      const res = await fetch(url, { credentials: "include" });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        throw new Error("Failed to fetch applicants");
      }
      return api.applications.list.responses[200].parse(await res.json());
    },
    enabled: !!jobId,
  });
}
