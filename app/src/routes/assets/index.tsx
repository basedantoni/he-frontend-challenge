import AssetsTable from "@/components/assets-table";
import TelemetryLogPanel from "@/components/telemetry-log-panel";
import type { Asset } from "@/lib/api.types";

import { createFileRoute } from "@tanstack/react-router";
import { assetQueries } from "@/lib/queries";
import { useState } from "react";

export const Route = createFileRoute("/assets/")({
  component: RouteComponent,
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(assetQueries.all()),
});

function RouteComponent() {
  const assets: Asset[] = Route.useLoaderData();

  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  const selectedAsset =
    assets.find((asset) => asset.id === selectedAssetId) ?? null;

  return (
    <div className="container mx-auto flex flex-col gap-8 max-w-5xl px-4 py-2">
      <AssetsTable
        assets={assets}
        selectedAssetId={selectedAssetId ?? ""}
        onSelectAsset={setSelectedAssetId}
      />
      {selectedAssetId && <TelemetryLogPanel assetId={selectedAssetId} />}
    </div>
  );
}
