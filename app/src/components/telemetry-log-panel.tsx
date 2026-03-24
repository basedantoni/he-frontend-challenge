import { assetQueries, telemetryQueries } from "@/lib/queries";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import type { Telemetry } from "@/lib/api.types";

interface TelemetryLogPanelProps {
  assetId: string;
}

function formatTimestamp(iso: string) {
  const d = new Date(iso);
  return (
    d.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }) +
    "." +
    String(d.getMilliseconds()).padStart(3, "0")
  );
}

export default function TelemetryLogPanel({ assetId }: TelemetryLogPanelProps) {
  const [log, setLog] = useState<Telemetry[]>([]);
  const lastTimestampRef = useRef<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data } = useQuery(telemetryQueries.getByAssetId(assetId));
  const { data: assetData } = useQuery(assetQueries.getById(assetId));

  // Reset when new asset is selected
  useEffect(() => {
    setLog([]);
    lastTimestampRef.current = null;
  }, [assetId]);

  useEffect(() => {
    if (!data) return;
    if (data.timestamp === lastTimestampRef.current) return;
    lastTimestampRef.current = data.timestamp;
    setLog((prev) => [...prev, data]);
  }, [data]);

  // Auto-scroll to latest entry
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [log]);

  return (
    <div className="font-mono text-sm rounded-lg overflow-hidden border border-border">
      <div className="px-4 py-2 border-b border-border flex items-center justify-between">
        <span className="font-sans text-xs uppercase tracking-wider">
          Telemetry Log - <span>{assetData?.name}</span>
        </span>
        <span className="text-xs">{log.length} readings</span>
      </div>
      <div className="h-72 overflow-y-auto">
        {log.length === 0 ? (
          <div className="px-4 py-3 text-xs">Waiting for data...</div>
        ) : (
          log.map((entry, i) => <LogLine key={i} entry={entry} />)
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

function LogLine({ entry }: { entry: Telemetry }) {
  const statusColor =
    entry.status === "down"
      ? "text-red-400"
      : entry.status === "standby"
        ? "text-amber-400"
        : entry.status === "operational"
          ? "text-emerald-400"
          : "text-blue-400";

  return (
    <div className="last:bg-muted flex gap-4 px-4 py-0.5 hover:bg-muted">
      <span className="text-foreground/50 shrink-0 select-none tabular-nums">
        {formatTimestamp(entry.timestamp)}
      </span>
      <span className="flex flex-1 gap-6 text-foreground flex-wrap">
        <span>
          temp{" "}
          <span className="text-foreground/50">
            {entry.temperature.toFixed(1)}°C
          </span>
        </span>
        <span>
          pressure{" "}
          <span className="text-foreground/50">
            {entry.pressure.toFixed(1)} PSI
          </span>
        </span>
        <span>
          vibration{" "}
          <span className="text-foreground/50">
            {entry.vibration.toFixed(3)}
          </span>
        </span>
        <span>
          power{" "}
          <span className="text-foreground/50">
            {entry.power_consumption.toFixed(2)} kW
          </span>
        </span>
        <span className={`ml-auto ${statusColor}`}>{entry.status}</span>
      </span>
    </div>
  );
}
