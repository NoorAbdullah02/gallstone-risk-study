"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { RiskGauge } from "@/components/risk-gauge";
import { getFeatures, predict, type FeatureSpec, type PredictionResponse } from "@/lib/api";
import { cn } from "@/lib/utils";

const CATEGORY_ORDER = ["Demographics", "Comorbidities", "Body Composition", "Laboratory"];

// The handful of values a clinician would have in front of them. Everything
// else stays behind "More details" so the first screen is one short form.
const ESSENTIAL_KEYS = ["Age", "Sex", "BMI", "Comorbidity", "DM", "Glucose", "CRP", "Vitamin_D"];

export default function PredictPage() {
  const [features, setFeatures] = useState<FeatureSpec[] | null>(null);
  const [values, setValues] = useState<Record<string, number>>({});
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getFeatures()
      .then(({ features }) => {
        setFeatures(features);
        setValues(defaultValues(features));
      })
      .catch((e) => setError(e.message));
  }, []);

  const { essential, extra } = useMemo(() => {
    if (!features) return { essential: [] as FeatureSpec[], extra: {} as Record<string, FeatureSpec[]> };
    const byKey = new Map(features.map((f) => [f.key, f]));
    const essential = ESSENTIAL_KEYS.map((k) => byKey.get(k)).filter(
      (f): f is FeatureSpec => Boolean(f)
    );
    const chosen = new Set(essential.map((f) => f.key));
    const extra = features
      .filter((f) => !chosen.has(f.key))
      .reduce<Record<string, FeatureSpec[]>>((acc, f) => {
        (acc[f.category] ??= []).push(f);
        return acc;
      }, {});
    return { essential, extra };
  }, [features]);

  const extraCount = features ? features.length - essential.length : 0;

  async function handlePredict() {
    setLoading(true);
    setError(null);
    try {
      setResult(await predict(values));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Prediction failed");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    if (!features) return;
    setValues(defaultValues(features));
    setResult(null);
    setError(null);
  }

  if (error && !features) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-14">
        <Card className="border-rose-500/30 bg-rose-500/5">
          <CardContent>
            <p className="font-medium">Could not load the form</p>
            <p className="text-sm text-muted-foreground">
              Start the backend: <code className="font-mono">uvicorn backend.main:app --reload --port 8000</code>
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!features) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading form&hellip;
      </div>
    );
  }

  const field = (spec: FeatureSpec) => (
    <SliderField
      key={spec.key}
      spec={spec}
      value={values[spec.key] ?? spec.mean}
      onChange={(v) => setValues((prev) => ({ ...prev, [spec.key]: v }))}
    />
  );

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Gallstone Risk Predictor</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
        Eight routine values are enough. Press <span className="font-medium text-foreground">Predict risk</span>{" "}
        for the model&rsquo;s estimated probability. Research prototype &mdash; not a diagnostic tool.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Patient values</CardTitle>
            <CardDescription>The form starts at the study averages.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-5 sm:grid-cols-2">{essential.map(field)}</div>

            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="mt-6 flex w-full items-center justify-between rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted"
            >
              <span>
                {showAll ? "Hide extra details" : `More details (${extraCount} optional values)`}
              </span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} />
            </button>

            {showAll && (
              <div className="mt-5 space-y-6">
                {CATEGORY_ORDER.filter((cat) => extra[cat]?.length).map((cat) => (
                  <div key={cat}>
                    <p className="mb-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {cat}
                    </p>
                    <div className="grid gap-5 sm:grid-cols-2">{extra[cat].map(field)}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={handlePredict} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Predict risk
              </Button>
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" /> Reset
              </Button>
            </div>
            {error && <p className="mt-3 text-sm text-rose-500">{error}</p>}
          </CardContent>
        </Card>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Estimated risk</CardTitle>
              <CardDescription>Logistic regression on the study data</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              {result ? (
                <RiskGauge probability={result.probability} riskLevel={result.risk_level} />
              ) : (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No result yet &mdash; press Predict risk.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function defaultValues(features: FeatureSpec[]) {
  const defaults: Record<string, number> = {};
  for (const f of features) defaults[f.key] = Math.round(f.mean * 10) / 10;
  return defaults;
}
