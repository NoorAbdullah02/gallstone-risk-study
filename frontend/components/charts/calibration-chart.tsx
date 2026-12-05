"use client";

import { CartesianGrid, Legend, ReferenceLine, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import { ChartBox } from "@/components/charts/chart-box";
import type { CurvePoint } from "@/lib/api";

export function CalibrationChart({ data }: { data: CurvePoint[] }) {
  return (
    <ChartBox height={300}>
      {(width, height) => (
      <ScatterChart width={width} height={height} margin={{ top: 12, right: 18, left: 0, bottom: 44 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis
          dataKey="predicted"
          type="number"
          domain={[0, 1]}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickMargin={6}
          label={{ value: "Mean predicted probability", position: "insideBottom", offset: -4, fontSize: 11, fill: "var(--muted-foreground)" }}
        />
        <YAxis
          dataKey="observed"
          type="number"
          domain={[0, 1]}
          width={54}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickMargin={4}
          label={{ value: "Observed proportion", angle: -90, position: "insideLeft", offset: 2, fontSize: 11, fill: "var(--muted-foreground)" }}
        />
        <Tooltip
          contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
          formatter={(v) => (typeof v === "number" ? v.toFixed(3) : v)}
        />
        <Legend
          verticalAlign="bottom"
          wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
        />
        <ReferenceLine
          segment={[{ x: 0, y: 0 }, { x: 1, y: 1 }]}
          stroke="var(--muted-foreground)"
          strokeDasharray="2 2"
          name="Perfectly calibrated"
        />
        <Scatter
          name="Nested OOF (seed 42)"
          data={data}
          fill="var(--primary)"
          line={{ stroke: "var(--primary)", strokeWidth: 2 }}
          shape="circle"
          isAnimationActive={false}
        />
      </ScatterChart>
      )}
    </ChartBox>
  );
}
