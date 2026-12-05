"use client";

import { Bar, BarChart, Cell, Tooltip, XAxis, YAxis } from "recharts";
import { ChartBox } from "@/components/charts/chart-box";
import type { CandidateLeaderboardRow } from "@/lib/api";

const FAMILY_COLORS: Record<string, string> = {
  LR: "var(--primary)",
  SVM: "var(--accent)",
  RF: "#f59e0b",
  ET: "#ec4899",
  HGB: "#64748b",
};

/** Backend rows look like "('LR', True, 'all', 0.1)" — turn that into a short label. */
function formatConfig(row: CandidateLeaderboardRow) {
  const inner = row.config.match(/\((.*)\)/)?.[1] ?? "";
  const parts = inner
    .split(",")
    .map((p) => p.trim().replace(/^['"]|['"]$/g, ""))
    .filter(Boolean);
  const [, engineered, features, param] = parts;

  const bits = [row.family];
  bits.push(engineered === "True" ? "FE" : "raw");
  if (features) bits.push(features === "all" ? "all" : `${features}`);
  if (param !== undefined) bits.push(`C=${param}`);
  return bits.join(" · ");
}

export function LeaderboardChart({ rows }: { rows: CandidateLeaderboardRow[] }) {
  const top = rows.slice(0, 10).map((r) => ({
    name: formatConfig(r),
    full: r.config,
    auc: r.full_data_cv_auc,
    family: r.family,
  }));

  return (
    <ChartBox height={360}>
      {(width, height) => (
      <BarChart width={width} height={height} data={top} layout="vertical" margin={{ top: 8, right: 28, left: 8, bottom: 22 }}>
        <XAxis
          type="number"
          domain={[0.7, 0.95]}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickMargin={6}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={156}
          tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
        />
        <Tooltip
          contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
          labelFormatter={(label) => top.find((t) => t.name === label)?.full ?? String(label)}
          formatter={(v) => (typeof v === "number" ? v.toFixed(4) : v)}
        />
        <Bar dataKey="auc" radius={[0, 6, 6, 0]} isAnimationActive={false}>
          {top.map((row, i) => (
            <Cell key={i} fill={FAMILY_COLORS[row.family] ?? "var(--muted-foreground)"} />
          ))}
        </Bar>
      </BarChart>
      )}
    </ChartBox>
  );
}
