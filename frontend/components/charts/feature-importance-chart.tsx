"use client";

import { Bar, BarChart, Tooltip, XAxis, YAxis } from "recharts";
import { ChartBox } from "@/components/charts/chart-box";

export function FeatureImportanceChart({ data }: { data: [string, number][] }) {
  const rows = data.slice(0, 12).map(([name, value]) => ({ name, value }));

  return (
    <ChartBox height={340}>
      {(width, height) => (
      <BarChart width={width} height={height} data={rows} layout="vertical" margin={{ top: 8, right: 24, left: 8, bottom: 18 }}>
        <XAxis type="number" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickMargin={6} />
        <YAxis
          type="category"
          dataKey="name"
          width={150}
          tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
        />
        <Tooltip
          contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
          formatter={(v) => (typeof v === "number" ? v.toFixed(4) : v)}
        />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="var(--accent)" isAnimationActive={false} />
      </BarChart>
      )}
    </ChartBox>
  );
}
