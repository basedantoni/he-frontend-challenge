import AssetConfigForm from "@/components/asset-config-form";
import { Button } from "@/components/ui/button";
import { assetQueries, configQueries } from "@/lib/queries";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useSuspenseQuery, useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/assets/$assetId_/configure")({
  component: RouteComponent,
  loader: ({ context, params: { assetId } }) => {
    return Promise.all([
      context.queryClient.ensureQueryData(assetQueries.getById(assetId)),
      context.queryClient.fetchQuery(configQueries.getByAssetId(assetId)).catch(() => null),
    ]);
  },
});

function RouteComponent() {
  const { assetId } = Route.useParams();
  const { data: asset } = useSuspenseQuery(assetQueries.getById(assetId));
  const { data: existingConfig } = useQuery({ ...configQueries.getByAssetId(assetId), retry: false });
  const router = useRouter();
  const [created, setCreated] = useState(false);

  if (created) {
    return (
      <div className="container mx-auto flex flex-col items-center gap-4 max-w-5xl px-4 py-12">
        <CheckCircle className="h-12 w-12 text-green-600" />
        <h2 className="text-xl font-semibold">Configuration Created</h2>
        <p className="text-muted-foreground">
          The configuration for {asset.name} has been saved.
        </p>
        <Button variant="outline" onClick={() => router.history.back()}>
          Back to Asset
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto flex flex-col gap-8 max-w-3xl px-4 py-2">
      <Button
        variant="ghost"
        className="self-start"
        onClick={() => router.history.back()}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>
      <AssetConfigForm
        assetId={assetId}
        defaultValues={existingConfig ?? undefined}
        onSuccess={() => setCreated(true)}
      />
    </div>
  );
}
