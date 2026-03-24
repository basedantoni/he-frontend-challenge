import type {
  Asset,
  AssetConfiguration,
  ConfigurationListResponse,
  DeleteConfigurationResponse,
  PowerHistory,
  Telemetry,
} from "@/lib/api.types";

const BASE_URL = "http://localhost:8000";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, init);

  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: res.statusText }));
    throw body;
  }

  return res.json();
}

export const api = {
  getAssets: () => fetchJson<Asset[]>("/api/assets"),
  getAsset: (assetId: string) => fetchJson<Asset>(`/api/assets/${assetId}`),
  getTelemetry: (assetId: string) =>
    fetchJson<Telemetry>(`/api/telemetry/${assetId}`),
  getPowerData: (assetId: string) =>
    fetchJson<PowerHistory>(`/api/power/${assetId}`),
  getConfigurations: () =>
    fetchJson<ConfigurationListResponse>("/api/configurations"),
  getConfiguration: (assetId: string) =>
    fetchJson<AssetConfiguration>(`/api/configuration/${assetId}`),
  createConfiguration: (config: AssetConfiguration) =>
    fetchJson<AssetConfiguration>(`/api/configuration`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    }),
  deleteConfiguration: (assetId: string) =>
    fetchJson<DeleteConfigurationResponse>(`/api/configuration/${assetId}`, {
      method: "DELETE",
    }),
};
