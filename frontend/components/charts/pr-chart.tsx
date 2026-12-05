"use client";

import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import { ChartBox } from "@/components/charts/chart-box";
import type { CurvePoint } from "@/lib/api";

export function PrChart({ data }: { data: CurvePoint[] }) {
  return (
    <ChartBox height={300}>
      {(width, height) => (
      <AreaChart width={width} height={height} data={data} margin={{ top: 12, right: 18, left: 0, bottom: 34 }}>
        <defs>
          <linearGradient id="prFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis
          dataKey="recall"
          type="number"
          domain={[0, 1]}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickMargin={6}
          label={{ value: "Recall", position: "insideBottom", offset: -4, fontSize: 11, fill: "var(--muted-foreground)" }}
        />
        <YAxis
          domain={[0, 1]}
          width={54}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickMargin={4}
          label={{ value: "Precision", angle: -90, position: "insideLeft", offset: 2, fontSize: 11, fill: "var(--muted-foreground)" }}
        />
        <Tooltip
          contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
          formatter={(v) => (typeof v === "number" ? v.toFixed(3) : v)}
        />
        <Area type="monotone" dataKey="precision" stroke="var(--primary)" strokeWidth={2.5} fill="url(#prFill)" isAnimationActive={false} />
      </AreaChart>
      )}
    </ChartBox>
  );
}
