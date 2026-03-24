import { describe, it, expect } from "vitest";
import { assetQueries, telemetryQueries, powerQueries, configQueries } from "@/lib/queries";

describe("assetQueries", () => {
  it("all() uses the assets cache key", () => {
    expect(assetQueries.all().queryKey).toEqual(["assets"]);
  });

  it("getById() scopes the cache key under the asset id", () => {
    expect(assetQueries.getById("abc").queryKey).toEqual(["assets", "abc"]);
  });
});

describe("telemetryQueries", () => {
  it("getByAssetId() scopes the cache key under the asset id", () => {
    expect(telemetryQueries.getByAssetId("abc").queryKey).toEqual(["telemetry", "abc"]);
  });

  it("getByAssetId() polls every 5 seconds", () => {
    expect(telemetryQueries.getByAssetId("abc").refetchInterval).toBe(5000);
  });
});

describe("powerQueries", () => {
  it("getByAssetId() scopes the cache key under the asset id", () => {
    expect(powerQueries.getByAssetId("abc").queryKey).toEqual(["power", "abc"]);
  });
});

describe("configQueries", () => {
  it("all() uses the configurations cache key", () => {
    expect(configQueries.all().queryKey).toEqual(["configurations"]);
  });

  it("getByAssetId() scopes the cache key under the asset id", () => {
    expect(configQueries.getByAssetId("abc").queryKey).toEqual(["configurations", "abc"]);
  });
});
