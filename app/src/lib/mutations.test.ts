import { describe, it, expect, vi, beforeEach } from "vitest";
import { api } from "@/lib/api";

function mockFetch(status: number, body: unknown) {
  const ok = status >= 200 && status < 300;
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok,
      status,
      statusText: "Error",
      json: () => Promise.resolve(body),
    })
  );
}

beforeEach(() => {
  vi.unstubAllGlobals();
});

describe("api.createConfiguration", () => {
  const validConfig = {
    asset_id: "asset-1",
    name: "Test Config",
    priority: "medium" as const,
    maintenance_mode: "scheduled" as const,
    operating_mode: "continuous" as const,
    maintenance_interval_days: 30,
    max_runtime_hours: 1000,
    warning_threshold_percent: 80,
    max_temperature_celsius: 100.0,
    max_pressure_psi: 500.0,
    efficiency_target_percent: 85.0,
    power_factor: 0.9,
    load_capacity_percent: 100.0,
    alert_email: "ops@example.com",
    location: "Building A",
    notes: null,
  };

  it("calls the correct endpoint with POST method", async () => {
    mockFetch(200, validConfig);
    await api.createConfiguration(validConfig);

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      "http://localhost:8000/api/configuration",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validConfig),
      })
    );
  });

  it("returns the created configuration on success", async () => {
    mockFetch(200, validConfig);
    const result = await api.createConfiguration(validConfig);
    expect(result).toEqual(validConfig);
  });

  it("throws the parsed error body on 422 validation error", async () => {
    const validationError = {
      detail: [
        { loc: ["body", "name"], msg: "Name too short", type: "value_error" },
      ],
    };
    mockFetch(422, validationError);

    await expect(api.createConfiguration(validConfig)).rejects.toEqual(
      validationError
    );
  });

  it("throws the parsed error body when asset is not found", async () => {
    const notFound = { detail: "Asset not found" };
    mockFetch(404, notFound);

    await expect(api.createConfiguration(validConfig)).rejects.toEqual(
      notFound
    );
  });
});
