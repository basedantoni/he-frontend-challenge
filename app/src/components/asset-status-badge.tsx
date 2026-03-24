import { Badge } from "@/components/ui/badge";

type AssetStatus = "standby" | "operational" | "maintenance" | null;

interface AssetStatusBadgeProps {
  status: AssetStatus;
}

export default function AssetStatusBadge({ status }: AssetStatusBadgeProps) {
  if (status === "standby") {
    return (
      <Badge
        variant="outline"
        className="text-xs border-yellow-500 text-yellow-600 dark:text-yellow-400"
      >
        Standby
      </Badge>
    );
  }
  if (status === "operational") {
    return (
      <Badge
        variant="outline"
        className="text-xs border-green-500 text-green-600 dark:text-green-400"
      >
        Operational
      </Badge>
    );
  }
  if (status === "maintenance") {
    return (
      <Badge
        variant="outline"
        className="text-xs border-blue-500 text-blue-600 dark:text-blue-400"
      >
        Maintenance
      </Badge>
    );
  }
  if (status === "down") {
    return (
      <Badge
        variant="outline"
        className="text-xs border-red-500 text-red-600 dark:text-red-400"
      >
        Down
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="text-xs border-gray-500 text-gray-600 dark:text-gray-400"
    >
      {status}
    </Badge>
  );
}
