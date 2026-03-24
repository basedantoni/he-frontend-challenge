import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AssetStatusBadge from "@/components/asset-status-badge";
import { ChartArea, Settings } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { Asset } from "@/lib/api.types";
import { Button } from "./ui/button";

interface AssetsTableProps {
  assets: Asset[];
  selectedAssetId: string;
  onSelectAsset: (id: string) => void;
}

export default function AssetsTable({
  assets,
  selectedAssetId,
  onSelectAsset,
}: AssetsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Power Details</TableHead>
          <TableHead className="text-right">Configure</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {assets.map((asset) => (
          <TableRow
            onClick={() => onSelectAsset(asset.id)}
            data-state={asset.id === selectedAssetId ? "selected" : undefined}
            key={asset.id}
            className="cursor-pointer"
          >
            <TableCell className="font-medium">{asset.name}</TableCell>
            <TableCell className="capitalize">{asset.type}</TableCell>
            <TableCell>{asset.location}</TableCell>
            <TableCell>
              <AssetStatusBadge status={asset.status} />
            </TableCell>
            <TableCell className="text-right">
              <Link
                to="/assets/$assetId"
                params={{ assetId: asset.id }}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex justify-end w-full"
              >
                <Button
                  className="px-6 cursor-pointer"
                  variant="outline"
                  size="icon"
                >
                  <ChartArea size={16} />
                </Button>
              </Link>
            </TableCell>
            <TableCell className="text-right">
              <Link
                to="/assets/$assetId/configure"
                params={{ assetId: asset.id }}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex justify-end w-full"
              >
                <Button
                  className="px-6 cursor-pointer"
                  variant="outline"
                  size="icon"
                >
                  <Settings size={16} />
                </Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
