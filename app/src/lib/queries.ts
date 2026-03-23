import { queryOptions } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const assetQueries = {
  all: () => queryOptions({ queryKey: ["assets"], queryFn: api.getAssets }),
  getById: (id: string) =>
    queryOptions({
      queryKey: ["assets", id],
      queryFn: () => api.getAsset(id),
    }),
};

export const telemetryQueries = {
  getByAssetId: (id: string) =>
    queryOptions({
      queryKey: ["telemetry", id],
      queryFn: () => api.getTelemetry(id),
      refetchInterval: 5000, // polling every 5s
    }),
};

export const powerQueries = {
  getByAssetId: (id: string) =>
    queryOptions({
      queryKey: ["power", id],
      queryFn: () => api.getPowerData(id),
    }),
};

export const configQueries = {
  all: () =>
    queryOptions({
      queryKey: ["configurations"],
      queryFn: api.getConfigurations,
    }),
  getByAssetId: (id: string) =>
    queryOptions({
      queryKey: ["configurations", id],
      queryFn: () => api.getConfiguration(id),
    }),
};
