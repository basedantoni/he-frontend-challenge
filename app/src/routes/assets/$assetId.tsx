import AssetStatusBadge from "@/components/asset-status-badge";
import PowerChart from "@/components/power-chart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { powerQueries } from "@/lib/queries";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, Settings } from "lucide-react";

export const Route = createFileRoute("/assets/$assetId")({
  component: RouteComponent,
  loader: ({ context, params: { assetId } }) => {
    return context.queryClient.ensureQueryData(
      powerQueries.getByAssetId(assetId),
    );
  },
});

function RouteComponent() {
  const { assetId } = Route.useParams();
  const { data: power } = useSuspenseQuery(powerQueries.getByAssetId(assetId));
  const router = useRouter();

  return (
    <div className="container mx-auto flex flex-col gap-8 max-w-5xl px-4 py-2">
      <div className="flex items-center gap-3">
        <Button variant="ghost" className="self-start" onClick={() => router.history.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Link to="/assets/$assetId/configure" params={{ assetId }}>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Configure
          </Button>
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Power History - {power.asset_name}</CardTitle>
          <CardDescription>
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <AssetStatusBadge status={power.metadata.status} />
              <span>
                Avg Historical Power: {power.metadata.avg_historical_power_kw}
              </span>
              <span>
                Avg Forecast Power: {power.metadata.avg_forecast_power_kw}
              </span>
              <span>
                Avg Efficiency: {power.metadata.avg_efficiency_percent}
              </span>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PowerChart powerHistory={power} />
        </CardContent>
      </Card>
    </div>
  );
}
