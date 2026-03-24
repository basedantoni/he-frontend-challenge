import {
  Area,
  ComposedChart,
  CartesianGrid,
  Line,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { PowerHistory } from "@/lib/api.types";

const chartConfig = {
  historical: {
    label: "Historical (kW)",
    color: "#2563eb",
  },
  forecast: {
    label: "Forecast (kW)",
    color: "#16a34a",
  },
  historical_eff: {
    label: "Historical Efficiency",
    color: "#9333ea",
  },
  forecast_eff: {
    label: "Forecast Efficiency",
    color: "#ea580c",
  },
} satisfies ChartConfig;

interface PowerAreaChartProps {
  powerHistory: PowerHistory;
}

export default function PowerChart({ powerHistory }: PowerAreaChartProps) {
  const lastHistory = powerHistory.history.at(-1);
  const firstForecast = powerHistory.forecast[0];

  const data = [
    ...powerHistory.history.map((p) => ({
      timestamp: p.timestamp,
      historical: p.power_kw,
      historical_eff: p.efficiency,
    })),
    // Bridge point: connect the two series at the history/forecast boundary
    // despite the interval mismatch (15-min history vs 30-min forecast).
    ...(lastHistory && firstForecast
      ? [
          {
            timestamp: firstForecast.timestamp,
            historical: lastHistory.power_kw,
            historical_eff: lastHistory.efficiency,
            forecast: firstForecast.power_kw,
            forecast_eff: firstForecast.efficiency,
          },
        ]
      : []),
    ...powerHistory.forecast.slice(1).map((p) => ({
      timestamp: p.timestamp,
      forecast: p.power_kw,
      forecast_eff: p.efficiency,
    })),
  ];

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ComposedChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="timestamp"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) =>
            new Date(value).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          }
        />
        {/* Left axis: power in kW */}
        <YAxis
          yAxisId="power"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(v) => `${Math.round(v)} kW`}
          domain={[
            (dataMin: number) => Math.min(dataMin * 1.1, -5),
            (dataMax: number) => Math.max(dataMax * 1.1, 5),
          ]}
        />
        {/* Right axis: efficiency */}
        <YAxis
          yAxisId="efficiency"
          orientation="right"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          domain={[0, 100]}
          tickFormatter={(v) => `${v}%`}
        />
        {/* Zero reference line separates consumption (positive) from generation (negative) */}
        <ReferenceLine
          yAxisId="power"
          y={0}
          stroke="hsl(var(--foreground))"
          strokeWidth={1.5}
          strokeDasharray="3 3"
          label={{ value: "0 kW", position: "insideTopRight", fontSize: 11 }}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value, name) => {
                if (name === "historical_eff" || name === "forecast_eff") {
                  return [
                    `${value}% `,
                    chartConfig[name as keyof typeof chartConfig].label,
                  ];
                }
                return [
                  `${value} kW `,
                  chartConfig[name as keyof typeof chartConfig]?.label ?? name,
                ];
              }}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />

        {/* Power areas */}
        <Area
          yAxisId="power"
          dataKey="historical"
          type="monotone"
          fill="var(--color-historical)"
          fillOpacity={0.3}
          stroke="var(--color-historical)"
        />
        <Area
          yAxisId="power"
          dataKey="forecast"
          type="monotone"
          fill="var(--color-forecast)"
          fillOpacity={0.3}
          stroke="var(--color-forecast)"
          strokeDasharray="4 4"
        />

        {/* Efficiency lines */}
        <Line
          yAxisId="efficiency"
          dataKey="historical_eff"
          type="monotone"
          stroke="var(--color-historical_eff)"
          strokeWidth={1.5}
          dot={false}
        />
        <Line
          yAxisId="efficiency"
          dataKey="forecast_eff"
          type="monotone"
          stroke="var(--color-forecast_eff)"
          strokeWidth={1.5}
          dot={false}
          strokeDasharray="4 4"
        />
      </ComposedChart>
    </ChartContainer>
  );
}
