"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  FileAudio,
  FileVideo,
  Image as ImageIcon,
  Layers,
  Loader2,
  RotateCcw,
} from "lucide-react";

import { ApiError, fetchJobStatus, resolveApiUrl, startMediaDownload } from "@/lib/api";
import { formatBytes, formatDuration } from "@/lib/format";
import { getContentTypeLabel } from "@/lib/platform";
import type { ConversionType, InspectResponse, JobStatusResponse } from "@/types/media";
import { PlatformBadge } from "./PlatformBadge";

interface MediaResultsProps {
  media: InspectResponse;
  onReset: () => void;
}

const CONVERSION_LABELS: Record<ConversionType, string> = {
  mp4: "MP4 Video",
  mp3: "MP3 Audio",
  original: "Original",
};

export function MediaResults({ media, onReset }: MediaResultsProps) {
  const availableTabs = useMemo<ConversionType[]>(() => {
    if (media.available_conversions.length > 0) {
      return media.available_conversions;
    }
    return ["original"];
  }, [media.available_conversions]);

  const [activeTab, setActiveTab] = useState<ConversionType>(availableTabs[0]);
  const [selectedFormatId, setSelectedFormatId] = useState<string | null>(null);
  const [job, setJob] = useState<JobStatusResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pollTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Sync tab + default real format whenever a new media item is inspected
  useEffect(() => {
    const initialTab = availableTabs[0];
    setActiveTab(initialTab);
    setJob(null);
    setError(null);
    setSubmitting(false);

    if (initialTab === "mp4") {
      setSelectedFormatId(media.resolutions[0]?.best_format_id ?? media.formats.find((f) => f.media_kind === "video")?.format_id ?? null);
    } else if (initialTab === "mp3") {
      setSelectedFormatId(media.audio_options.find((a) => a.conversion === "mp3")?.format_id ?? media.audio_options[0]?.format_id ?? null);
    } else {
      setSelectedFormatId(media.formats[0]?.format_id ?? null);
    }
  }, [media, availableTabs]);

  // Select a sensible default format when user switches tabs
  const handleTabChange = (tab: ConversionType) => {
    setActiveTab(tab);
    setError(null);
    setJob(null);
    if (tab === "mp4") {
      setSelectedFormatId(
        media.resolutions[0]?.best_format_id ??
          media.formats.find((f) => f.media_kind === "video")?.format_id ??
          null
      );
    } else if (tab === "mp3") {
      setSelectedFormatId(
        media.audio_options.find((a) => a.conversion === "mp3")?.format_id ??
          media.audio_options[0]?.format_id ??
          null
      );
    } else {
      setSelectedFormatId(media.formats[0]?.format_id ?? null);
    }
  };

  // Cleanup polling on unmount
  useEffect(() => {
    return () => {
      if (pollTimerRef.current !== null) {
        window.clearTimeout(pollTimerRef.current);
      }
      abortRef.current?.abort();
    };
  }, []);

  const stopPolling = () => {
    if (pollTimerRef.current !== null) {
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    abortRef.current?.abort();
    abortRef.current = null;
  };

  const pollStatus = (jobId: string) => {
    stopPolling();
    const controller = new AbortController();
    abortRef.current = controller;

    const tick = async () => {
      try {
        const status = await fetchJobStatus(jobId, controller.signal);
        setJob(status);
        if (status.status === "ready" || status.status === "failed" || status.status === "expired") {
          stopPolling();
          if (status.status === "failed") {
            setError(status.error || "Processing failed. Please try another format.");
          }
          return;
        }
        pollTimerRef.current = window.setTimeout(tick, 1000);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        stopPolling();
        setError(err instanceof ApiError ? err.message : "Lost connection while checking job status.");
      }
    };

    void tick();
  };

  const handleStartDownload = async () => {
    setError(null);
    setSubmitting(true);
    setJob(null);
    stopPolling();

    try {
      const created = await startMediaDownload({
        url: media.source_url,
        format_id: selectedFormatId,
        conversion: activeTab,
      });
      setJob({
        job_id: created.job_id,
        status: created.status,
        platform: created.platform,
        conversion: created.conversion,
        progress: 2,
        message: created.message,
        title: media.title,
        filename: null,
        mime_type: null,
        file_size_bytes: null,
        download_token: null,
        download_url: null,
        expires_at: null,
        error: null,
        error_code: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      pollStatus(created.job_id);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not start download job.");
    } finally {
      setSubmitting(false);
    }
  };

  const isBusy =
    submitting ||
    (job !== null &&
      (job.status === "queued" ||
        job.status === "validating" ||
        job.status === "downloading" ||
        job.status === "processing"));

  const thumbnailSrc = media.thumbnail?.url ? resolveApiUrl(media.thumbnail.url) : null;
  const thumbnailDownloadSrc = thumbnailSrc
    ? `${thumbnailSrc}${thumbnailSrc.includes("?") ? "&" : "?"}download=true`
    : null;
  const durationLabel = formatDuration(media.duration_seconds);

  const mp3Options = media.audio_options.filter((opt) => opt.conversion === "mp3");
  const originalOptions = media.formats;

  return (
    <section
      aria-label="Inspection results"
      className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="grid gap-6 p-5 sm:grid-cols-[260px_1fr] sm:p-6">
        {/* Thumbnail & metadata column */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
            {thumbnailSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumbnailSrc}
                alt={media.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-zinc-400">
                <ImageIcon className="h-7 w-7" />
                <span className="text-xs">No thumbnail preview</span>
              </div>
            )}
            {durationLabel ? (
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-zinc-950/80 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                <Clock className="h-3 w-3" />
                {durationLabel}
              </span>
            ) : null}
          </div>

          {thumbnailDownloadSrc ? (
            <a
              href={thumbnailDownloadSrc}
              download
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Download Thumbnail
            </a>
          ) : null}
        </div>

        {/* Details & format selection column */}
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <PlatformBadge
              platform={media.platform}
              suffix={getContentTypeLabel(media.content_type)}
              size="md"
            />
            <button
              type="button"
              onClick={() => {
                stopPolling();
                onReset();
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New URL
            </button>
          </div>

          <h2 className="mt-3 text-lg font-semibold leading-snug text-zinc-900 sm:text-xl">
            {media.title}
          </h2>
          {media.uploader ? (
            <p className="mt-1 truncate text-sm text-zinc-500">{media.uploader}</p>
          ) : null}

          {media.warnings.length > 0 ? (
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
              {media.warnings.map((warning) => (
                <p key={warning}>{warning}</p>
              ))}
            </div>
          ) : null}

          {/* Output type selector */}
          <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-zinc-100 p-1">
            {availableTabs.map((tab) => {
              const active = activeTab === tab;
              const Icon =
                tab === "mp4" ? FileVideo : tab === "mp3" ? FileAudio : Layers;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  disabled={isBusy}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? "bg-white text-zinc-900 shadow-xs"
                      : "text-zinc-600 hover:text-zinc-900"
                  } disabled:opacity-60`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{CONVERSION_LABELS[tab]}</span>
                </button>
              );
            })}
          </div>

          {/* Available real formats for selected tab */}
          <div className="mt-4 space-y-2">
            {activeTab === "mp4" ? (
              media.resolutions.length > 0 ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {media.resolutions.map((res) => {
                    const selected = selectedFormatId === res.best_format_id;
                    const sizeText = formatBytes(res.filesize_bytes, res.filesize_approx);
                    return (
                      <button
                        key={res.best_format_id}
                        type="button"
                        disabled={isBusy}
                        onClick={() => {
                          setSelectedFormatId(res.best_format_id);
                          setJob(null);
                          setError(null);
                        }}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          selected
                            ? "border-zinc-900 bg-zinc-900 text-white shadow-xs"
                            : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50"
                        } disabled:opacity-60`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-sm font-semibold">
                            <span>{res.resolution}</span>
                            {res.fps && res.fps > 30 ? (
                              <span className={`text-xs font-normal ${selected ? "text-zinc-300" : "text-zinc-500"}`}>
                                {Math.round(res.fps)}fps
                              </span>
                            ) : null}
                          </div>
                          <p className={`text-[11px] ${selected ? "text-zinc-300" : "text-zinc-500"}`}>
                            MP4{res.requires_merge ? " · merged audio" : ""}
                          </p>
                        </div>
                        <span className={`text-xs font-medium ${selected ? "text-zinc-200" : "text-zinc-500"}`}>
                          {sizeText ?? "Size varies"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-3 text-sm text-zinc-600">
                  Best available MP4 output from the source will be used.
                </p>
              )
            ) : activeTab === "mp3" ? (
              <div className="space-y-2">
                {(mp3Options.length > 0 ? mp3Options : media.audio_options).map((opt) => {
                  const selected = selectedFormatId === opt.format_id;
                  const sizeText = formatBytes(opt.filesize_bytes, opt.filesize_approx);
                  return (
                    <button
                      key={`${opt.format_id}-${opt.conversion}`}
                      type="button"
                      disabled={isBusy}
                      onClick={() => {
                        setSelectedFormatId(opt.format_id);
                        setJob(null);
                        setError(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                        selected
                          ? "border-zinc-900 bg-zinc-900 text-white shadow-xs"
                          : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50"
                      } disabled:opacity-60`}
                    >
                      <div>
                        <p className="text-sm font-semibold">MP3 Audio</p>
                        <p className={`text-xs ${selected ? "text-zinc-300" : "text-zinc-500"}`}>
                          {opt.label}
                        </p>
                      </div>
                      <span className={`text-xs font-medium ${selected ? "text-zinc-200" : "text-zinc-500"}`}>
                        {sizeText ?? "Converted"}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
                {originalOptions.map((fmt) => {
                  const selected = selectedFormatId === fmt.format_id;
                  const sizeText = formatBytes(fmt.filesize_bytes, fmt.filesize_approx);
                  return (
                    <button
                      key={fmt.format_id}
                      type="button"
                      disabled={isBusy}
                      onClick={() => {
                        setSelectedFormatId(fmt.format_id);
                        setJob(null);
                        setError(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        selected
                          ? "border-zinc-900 bg-zinc-900 text-white"
                          : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50"
                      } disabled:opacity-60`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{fmt.label}</p>
                        <p className={`text-[11px] ${selected ? "text-zinc-300" : "text-zinc-500"}`}>
                          ID {fmt.format_id}
                          {fmt.vcodec ? ` · ${fmt.vcodec}` : ""}
                          {fmt.acodec ? ` · ${fmt.acodec}` : ""}
                        </p>
                      </div>
                      <span className={`ml-3 shrink-0 text-xs ${selected ? "text-zinc-200" : "text-zinc-500"}`}>
                        {sizeText ?? "—"}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Processing / Error / Ready feedback */}
          {error ? (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}

          {job && isBusy ? (
            <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-700">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  {job.message || "Processing media..."}
                </span>
                <span>{Math.round(job.progress)}%</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                <div
                  className="h-full rounded-full bg-zinc-900 transition-all duration-300"
                  style={{ width: `${Math.max(4, Math.min(100, job.progress))}%` }}
                />
              </div>
            </div>
          ) : null}

          {/* Primary action */}
          <div className="mt-5">
            {job?.status === "ready" && job.download_url ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <a
                  href={resolveApiUrl(job.download_url)}
                  download={job.filename || undefined}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    Save {job.filename ? job.filename.slice(0, 28) : "File"}
                    {job.file_size_bytes ? ` (${formatBytes(job.file_size_bytes)})` : ""}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleStartDownload}
                  className="rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                >
                  Reprocess
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleStartDownload}
                disabled={isBusy || media.formats.length === 0}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isBusy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Preparing {CONVERSION_LABELS[activeTab]}...</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download {CONVERSION_LABELS[activeTab]}</span>
                  </>
                )}
              </button>
            )}
            <p className="mt-2 text-center text-[11px] text-zinc-500">
              Temporary files are served via one-off secure tokens and deleted automatically after expiry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
