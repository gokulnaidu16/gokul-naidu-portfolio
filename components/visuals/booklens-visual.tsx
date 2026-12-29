"use client";

import type { ProjectEnsembleWeight, ProjectMetric } from "@/types/portfolio";

type PipelineStage = {
  step: string;
  tag: string;
  title: string;
  details: string[];
  isEnsemble?: boolean;
};

const pipelineStages: PipelineStage[] = [
  {
    step: "01",
    tag: "SOURCE",
    title: "Book Dataset",
    details: ["11,046 books", "Metadata & ratings"],
  },
  {
    step: "02",
    tag: "CLEAN",
    title: "Data Preprocessing",
    details: ["Cleaning & validation", "Exploratory analysis"],
  },
  {
    step: "03",
    tag: "ENGINEER",
    title: "Feature Engineering",
    details: ["Author reputation", "Engineered features"],
  },
  {
    step: "04",
    tag: "TRAIN",
    title: "Ridge Regression + CatBoost",
    details: ["Tuned regression", "Gradient boosting"],
  },
  {
    step: "05",
    tag: "BLEND",
    title: "Hybrid Ensemble",
    details: ["Ridge 44%", "CatBoost 56%"],
    isEnsemble: true,
  },
  {
    step: "06",
    tag: "OUTPUT",
    title: "Rating Prediction",
    details: ["Explainable AI", "Integrated engine"],
  },
];

export function BookLensVisual({
  metrics = [],
  ensembleWeights = [],
}: {
  metrics?: ProjectMetric[];
  ensembleWeights?: ProjectEnsembleWeight[];
}) {
  return (
    <div
      className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_18%_0%,rgba(111,140,255,.14),transparent_36%),radial-gradient(circle_at_88%_100%,rgba(103,232,249,.09),transparent_34%),#070c18] p-5 sm:p-7 lg:p-8"
      aria-label="BookLens-AI machine learning architecture pipeline and evaluation metrics"
    >
      {/* Subtle blueprint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(rgba(127,159,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(127,159,255,.06)_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Top status bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <span className="font-mono text-[10px] uppercase tracking-[.18em] text-indigo-200/65">
          BookLens-AI // ML Architecture Pipeline
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[.14em] text-cyan-200/80">
          <span
            className="size-1.5 rounded-full bg-cyan-300"
            style={{ animation: "stage-pulse 2.2s ease-in-out infinite" }}
          />
          End-to-End Hybrid Ensemble
        </span>
      </div>

      {/* 6-Stage Animated Pipeline */}
      <div className="relative z-10 py-6 sm:py-7">
        <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-3">
          {pipelineStages.map((stage, index) => {
            const isLast = index === pipelineStages.length - 1;
            return (
              <li key={stage.step} className="relative flex flex-col">
                <div
                  className={`group/stage relative flex h-full flex-col justify-between rounded-sm border p-3.5 transition-all duration-300 ${
                    stage.isEnsemble
                      ? "border-cyan-300/30 bg-[#0d172c]/95 shadow-[0_0_24px_-12px_rgba(103,232,249,.45)] hover:border-cyan-300/50"
                      : "border-white/10 bg-[#0b1222]/85 hover:border-indigo-300/35 hover:bg-[#0f182d]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[8px] tracking-[.16em] text-slate-400">
                      <span>
                        {stage.step} / {stage.tag}
                      </span>
                      <span
                        className={`size-1.5 rounded-full ${
                          stage.isEnsemble ? "bg-cyan-300" : "bg-indigo-300"
                        }`}
                        style={{
                          animation: `stage-pulse 2.6s ease-in-out ${index * 0.35}s infinite`,
                        }}
                      />
                    </div>
                    <h4 className="mt-2.5 font-display text-[13px] font-semibold leading-snug tracking-[-.02em] text-white transition-colors group-hover/stage:text-cyan-100">
                      {stage.title}
                    </h4>
                  </div>

                  <div className="mt-3 border-t border-white/10 pt-2.5">
                    {stage.isEnsemble && ensembleWeights.length === 2 ? (
                      <div className="space-y-2">
                        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <span
                            className="h-full bg-indigo-400"
                            style={{ width: `${ensembleWeights[0].percentage}%` }}
                          />
                          <span
                            className="h-full bg-cyan-300"
                            style={{ width: `${ensembleWeights[1].percentage}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between font-mono text-[9px] text-slate-300">
                          <span className="text-indigo-200">
                            Ridge {ensembleWeights[0].percentage}%
                          </span>
                          <span className="text-cyan-200">
                            CatBoost {ensembleWeights[1].percentage}%
                          </span>
                        </div>
                      </div>
                    ) : (
                      <ul className="space-y-1">
                        {stage.details.map((detail) => (
                          <li
                            key={detail}
                            className="font-mono text-[9px] leading-relaxed text-slate-400"
                          >
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Desktop horizontal animated connector */}
                {!isLast ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 top-1/2 z-20 hidden h-px w-3 -translate-y-1/2 overflow-hidden bg-indigo-300/25 xl:block"
                  >
                    <span
                      className="block h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
                      style={{
                        animation: `flow-x 2.4s ease-in-out ${index * 0.28}s infinite`,
                      }}
                    />
                  </div>
                ) : null}

                {/* Mobile vertical animated connector */}
                {!isLast ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none mx-auto -mb-3.5 h-3.5 w-px overflow-hidden bg-indigo-300/25 sm:hidden"
                  >
                    <span
                      className="block h-1/2 w-full bg-gradient-to-b from-transparent via-cyan-200 to-transparent"
                      style={{
                        animation: `flow-y 2.2s ease-in-out ${index * 0.25}s infinite`,
                      }}
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>

        {/* Compact accessible text flow caption */}
        <p className="mt-4 hidden items-center justify-center gap-2 font-mono text-[9px] tracking-[.08em] text-slate-500 xl:flex">
          <span>Book Dataset</span>
          <span className="text-indigo-300/50">→</span>
          <span>Data Preprocessing</span>
          <span className="text-indigo-300/50">→</span>
          <span>Feature Engineering</span>
          <span className="text-indigo-300/50">→</span>
          <span>Ridge Regression + CatBoost</span>
          <span className="text-indigo-300/50">→</span>
          <span>Hybrid Ensemble</span>
          <span className="text-indigo-300/50">→</span>
          <span>Rating Prediction</span>
        </p>
      </div>

      {/* Verified Performance Metrics */}
      {metrics.length > 0 ? (
        <div className="relative z-10 border-t border-white/10 pt-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[.16em] text-cyan-200/75">
              Verified Performance Metrics
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[.14em] text-slate-500">
              Cross-Validation · Independent Test Set
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 sm:gap-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className={`rounded-sm border px-3.5 py-3 transition-colors ${
                  metric.highlight
                    ? "border-cyan-300/30 bg-cyan-300/[.06] hover:border-cyan-300/45"
                    : "border-white/10 bg-[#0b1222]/75 hover:border-indigo-300/30"
                }`}
              >
                <p className="font-mono text-[9px] uppercase tracking-[.12em] text-slate-400">
                  {metric.label}
                </p>
                <p
                  className={`mt-1.5 font-display text-xl font-semibold tracking-[-.03em] tabular-nums sm:text-2xl ${
                    metric.highlight ? "text-cyan-200" : "text-white"
                  }`}
                >
                  {metric.value}
                </p>
                {metric.detail ? (
                  <p className="mt-1 text-[11px] text-slate-500">{metric.detail}</p>
                ) : null}
              </div>
            ))}

            {ensembleWeights.length === 2 ? (
              <div className="col-span-2 flex flex-col justify-between rounded-sm border border-indigo-300/20 bg-[radial-gradient(circle_at_90%_0%,rgba(111,140,255,.14),transparent_48%),linear-gradient(135deg,#0c1426,#0a1120)] px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[9px] uppercase tracking-[.12em] text-slate-400">
                    Ensemble Weights
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[.1em] text-slate-500">
                    Hybrid Blend
                  </p>
                </div>

                <div className="mt-2.5 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="size-2 shrink-0 rounded-full bg-indigo-400" />
                    <span className="text-xs text-slate-300">{ensembleWeights[0].label}</span>
                    <span className="font-display text-xl font-semibold tabular-nums text-white sm:text-2xl">
                      {ensembleWeights[0].percentage}%
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="size-2 shrink-0 rounded-full bg-cyan-300" />
                    <span className="text-xs text-slate-300">{ensembleWeights[1].label}</span>
                    <span className="font-display text-xl font-semibold tabular-nums text-cyan-200 sm:text-2xl">
                      {ensembleWeights[1].percentage}%
                    </span>
                  </div>
                </div>

                <div
                  className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-white/10"
                  role="img"
                  aria-label={`Ensemble blend: ${ensembleWeights[0].label} ${ensembleWeights[0].percentage} percent, ${ensembleWeights[1].label} ${ensembleWeights[1].percentage} percent`}
                >
                  <span
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-300"
                    style={{ width: `${ensembleWeights[0].percentage}%` }}
                  />
                  <span
                    className="h-full bg-gradient-to-r from-cyan-400 to-cyan-200"
                    style={{ width: `${ensembleWeights[1].percentage}%` }}
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Bottom meta strip */}
      <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[.12em] text-slate-500">
        <span>MSc Data Science &amp; AI Academic Team Project</span>
        <span>Ablation Studies · Explainable AI · Prediction Engine</span>
      </div>
    </div>
  );
}
