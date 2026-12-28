export type Platform = "youtube" | "facebook" | "instagram";

export type ContentType = "video" | "shorts" | "reel" | "post" | "audio" | "image";

export type ConversionType = "original" | "mp4" | "mp3";

export type JobStatus =
  | "queued"
  | "validating"
  | "downloading"
  | "processing"
  | "ready"
  | "failed"
  | "expired";

export interface MediaFormat {
  format_id: string;
  ext: string;
  label: string;
  resolution: string | null;
  width: number | null;
  height: number | null;
  fps: number | null;
  vcodec: string | null;
  acodec: string | null;
  abr_kbps: number | null;
  vbr_kbps: number | null;
  tbr_kbps: number | null;
  filesize_bytes: number | null;
  filesize_approx: boolean;
  has_video: boolean;
  has_audio: boolean;
  requires_merge: boolean;
  media_kind: "video" | "audio" | "image";
}

export interface ResolutionOption {
  resolution: string;
  height: number;
  fps: number | null;
  best_format_id: string;
  filesize_bytes: number | null;
  filesize_approx: boolean;
  ext: string;
  requires_merge: boolean;
}

export interface AudioOption {
  format_id: string;
  label: string;
  ext: string;
  conversion: ConversionType;
  abr_kbps: number | null;
  acodec: string | null;
  filesize_bytes: number | null;
  filesize_approx: boolean;
}

export interface ThumbnailInfo {
  url: string | null;
  token: string | null;
  width: number | null;
  height: number | null;
}

export interface InspectResponse {
  platform: Platform;
  content_type: ContentType;
  source_url: string;
  media_id: string | null;
  title: string;
  uploader: string | null;
  duration_seconds: number | null;
  thumbnail: ThumbnailInfo | null;
  resolutions: ResolutionOption[];
  formats: MediaFormat[];
  audio_options: AudioOption[];
  available_conversions: ConversionType[];
  is_image_only: boolean;
  warnings: string[];
}

export interface DownloadCreatedResponse {
  job_id: string;
  status: JobStatus;
  platform: Platform;
  conversion: ConversionType;
  status_url: string;
  message: string;
}

export interface JobStatusResponse {
  job_id: string;
  status: JobStatus;
  platform: Platform | null;
  conversion: ConversionType;
  progress: number;
  message: string;
  title: string | null;
  filename: string | null;
  mime_type: string | null;
  file_size_bytes: number | null;
  download_token: string | null;
  download_url: string | null;
  expires_at: string | null;
  error: string | null;
  error_code: string | null;
  created_at: string;
  updated_at: string;
}
