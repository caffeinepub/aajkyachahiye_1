import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CustomerDemand, WorkerRegistration } from "../backend.d";
import { useActor } from "./useActor";

export function useGetTodayDemandCounts() {
  const { actor, isFetching } = useActor();
  return useQuery<[string, bigint][]>({
    queryKey: ["todayDemandCounts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTodayDemandCounts();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useGetAllDemands() {
  const { actor, isFetching } = useActor();
  return useQuery<CustomerDemand[]>({
    queryKey: ["allDemands"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDemands();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllWorkers() {
  const { actor, isFetching } = useActor();
  return useQuery<WorkerRegistration[]>({
    queryKey: ["allWorkers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWorkers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitDemand() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      service: string;
      details: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.submitDemand(
        data.name,
        data.phone,
        data.service,
        data.details,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todayDemandCounts"] });
      qc.invalidateQueries({ queryKey: ["allDemands"] });
    },
  });
}

export function useRegisterWorker() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      service: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      return actor.registerWorker(data.name, data.phone, data.service);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allWorkers"] });
    },
  });
}
