import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AssetStatusBadge from "@/components/asset-status-badge";
import type { Asset } from "@/lib/api.types";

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
          <TableHead className="text-right">Status</TableHead>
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
            <TableCell className="text-right">
              <AssetStatusBadge status={asset.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
