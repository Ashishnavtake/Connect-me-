"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { AlertCircle, LoaderCircle, RadioTower, RefreshCw, Sparkles } from "lucide-react";

const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to reach API");
  }
  return response.json();
};

const examples = [
  "The redesign made our forecasting workflow dramatically faster and easier to trust.",
  "The model is unstable in production and our alerting needs a serious rethink."
];

export function PlaygroundCard() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  const [backendState, setBackendState] = useState<"connecting" | "connected" | "timed_out">(
    "connecting"
  );
  const { data, error, isLoading } = useSWR(`${apiUrl}/health`, fetcher, {
    revalidateOnFocus: false
  });
  const [text, setText] = useState(examples[0]);
  const [result, setResult] = useState<null | {
    label: string;
    confidence: number;
    summary: string;
  }>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      if (mounted) {
        setBackendState("timed_out");
      }
    }, 2200);

    fetch(`${apiUrl}/ping`, {
      signal: controller.signal,
      cache: "no-store"
    })
      .then(() => {
        if (mounted) {
          window.clearTimeout(timer);
          setBackendState("connected");
        }
      })
      .catch(() => {
        if (mounted) {
          window.clearTimeout(timer);
          setBackendState("timed_out");
        }
      });

    return () => {
      mounted = false;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [apiUrl]);

  const runAnalysis = async () => {
    setPending(true);
    setResult(null);

    try {
      const response = await fetch(`${apiUrl}/api/v1/sentiment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error("Playground request failed");
      }

      const payload = await response.json();
      setResult(payload);
    } catch {
      setResult({
        label: "offline fallback",
        confidence: 0.52,
        summary:
          "The backend is unavailable, so the UI gracefully switched to a fallback state for demo continuity."
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="panel relative overflow-hidden rounded-[32px] border border-white/10 p-6 md:p-8">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-accent/10 to-transparent" />
      <div className="relative space-y-6">
        {backendState !== "connected" ? (
          <div
            className={`rounded-[22px] border px-4 py-3 text-sm ${
              backendState === "connecting"
                ? "border-accent/20 bg-accent/10 text-accent"
                : "border-amber-400/20 bg-amber-400/10 text-amber-200"
            }`}
          >
            {backendState === "connecting" ? (
              <span className="inline-flex items-center gap-2">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Igniting the server engines. Render may take a few seconds to wake up.
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Backend is waking up from a free-tier nap. Hang tight for 20-30 seconds.
              </span>
            )}
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-accent">Live AI Playground</p>
            <h3 className="mt-3 font-display text-2xl text-white">Sentiment signal demo</h3>
          </div>
          <div className="rounded-full border border-white/10 px-3 py-2 text-xs text-zinc-300">
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Checking API
              </span>
            ) : error ? (
              "Backend offline"
            ) : (
              <span className="inline-flex items-center gap-2 text-emerald-300">
                <RadioTower className="h-4 w-4" />
                {data?.status ?? "healthy"}
              </span>
            )}
          </div>
        </div>
        <p className="text-sm leading-7 text-zinc-400">
          This widget calls the FastAPI service and preserves a graceful fallback state while the
          model warms up or the API is unavailable.
        </p>
        <div className="space-y-3">
          <label htmlFor="playground" className="text-sm text-zinc-300">
            Paste sample product feedback
          </label>
          <textarea
            id="playground"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="min-h-40 w-full rounded-[24px] border border-white/10 bg-white/5 p-4 text-sm text-white outline-none transition focus:border-accent"
          />
          <div className="flex flex-wrap gap-3">
            {examples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setText(example)}
                className="rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-300 transition hover:border-accent hover:text-white"
              >
                Load example
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={runAnalysis}
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          Run analysis
        </button>
        {backendState === "timed_out" ? (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white transition hover:border-accent hover:text-accent"
          >
            <RefreshCw className="h-4 w-4" />
            Retry connection
          </button>
        ) : null}
        <div className="rounded-[28px] border border-white/10 bg-black/20 p-5">
          {!result ? (
            <div className="space-y-3 text-sm text-zinc-400">
              <p className="text-white">Awaiting analysis</p>
              <p>Submit text to preview model response, confidence, and experience-safe fallback behavior.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-display text-xl capitalize text-white">{result.label}</p>
                <p className="text-sm text-accent">
                  Confidence {Math.round(result.confidence * 100)}%
                </p>
              </div>
              <p className="text-sm leading-7 text-zinc-400">{result.summary}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
