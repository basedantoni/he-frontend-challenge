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

describe("api.getAssets", () => {
  it("returns parsed JSON on success", async () => {
    const assets = [{ id: "1", name: "Pump A" }];
    mockFetch(200, assets);

    const result = await api.getAssets();

    expect(result).toEqual(assets);
  });

  it("calls the correct endpoint", async () => {
    mockFetch(200, []);
    await api.getAssets();

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      "http://localhost:8000/api/assets",
      undefined
    );
  });

  it("throws the parsed error body on non-ok response", async () => {
    mockFetch(500, { detail: "Internal server error" });

    await expect(api.getAssets()).rejects.toEqual({
      detail: "Internal server error",
    });
  });

  it("falls back to statusText when error body is not JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        statusText: "Service Unavailable",
        json: () => Promise.reject(new SyntaxError("not json")),
      })
    );

    await expect(api.getAssets()).rejects.toEqual({
      detail: "Service Unavailable",
    });
  });
});

describe("api.getAsset", () => {
  it("calls the correct endpoint with the asset id", async () => {
    mockFetch(200, { id: "abc" });
    await api.getAsset("abc");

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      "http://localhost:8000/api/assets/abc",
      undefined
    );
  });
});

describe("api.getTelemetry", () => {
  it("calls the correct endpoint with the asset id", async () => {
    mockFetch(200, { asset_id: "abc", temperature: 72 });
    await api.getTelemetry("abc");

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      "http://localhost:8000/api/telemetry/abc",
      undefined
    );
  });
});

describe("api.getPowerData", () => {
  it("calls the correct endpoint with the asset id", async () => {
    mockFetch(200, { asset_id: "abc" });
    await api.getPowerData("abc");

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      "http://localhost:8000/api/power/abc",
      undefined
    );
  });
});
