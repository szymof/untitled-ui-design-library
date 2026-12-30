export type UploadStatus = "uploading" | "complete";
export type UploadWidth = "wide" | "compact";

export interface UploadItem {
  id: string;
  name: string;
  sizeBytes: number;
  progress: number;
  status: UploadStatus;
}

export interface SampleUploadFile {
  name: string;
  sizeBytes: number;
}

export interface FileTypeMeta {
  label: string;
  color: string;
  badgeWidth: number;
  textX: number;
  fontSize: number;
}

export const FILE_UPLOAD_DEFAULT_ITEMS: UploadItem[] = [
  {
    id: "fu-1",
    name: "Tech design requirements.pdf",
    sizeBytes: 204800,
    progress: 100,
    status: "complete",
  },
  {
    id: "fu-2",
    name: "Dashboard prototype FINAL.fig",
    sizeBytes: 4404019,
    progress: 80,
    status: "uploading",
  },
];

export const FILE_UPLOAD_STATIC_QUEUE_ITEMS: UploadItem[] = [
  {
    id: "static-1",
    name: "Tech design requirements.pdf",
    sizeBytes: 204800,
    progress: 100,
    status: "complete",
  },
  {
    id: "static-2",
    name: "Dashboard recording.mp4",
    sizeBytes: 16777216,
    progress: 40,
    status: "uploading",
  },
  {
    id: "static-3",
    name: "Dashboard prototype FINAL.fig",
    sizeBytes: 4404019,
    progress: 80,
    status: "uploading",
  },
];

export const FILE_UPLOAD_SAMPLE_FILES: SampleUploadFile[] = [
  { name: "Brand guidelines v2.pdf", sizeBytes: 1572864 },
  { name: "Product walkthrough.mp4", sizeBytes: 12582912 },
  { name: "Hero illustration.svg", sizeBytes: 147456 },
  { name: "Design tokens.fig", sizeBytes: 3145728 },
];

const FILE_TYPE_COLOR_MAP: Record<string, string> = {
  PDF: "#dc2626",
  MP4: "#2563eb",
  MOV: "#2563eb",
  FIG: "#7f56d9",
  SVG: "#059669",
  PNG: "#059669",
  JPG: "#059669",
  JPEG: "#059669",
  GIF: "#059669",
};

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatUploadProgressLabel(sizeBytes: number, progress: number): string {
  const clamped = Math.min(100, Math.max(0, progress));
  const totalLabel = formatFileSize(sizeBytes);
  const uploadedLabel = formatFileSize(Math.round((sizeBytes * clamped) / 100));
  return `${uploadedLabel} of ${totalLabel}`;
}

export function getFileTypeMeta(filename: string): FileTypeMeta {
  const ext = (filename.split(".").pop() || "FILE").toUpperCase().slice(0, 4) || "FILE";
  const color = FILE_TYPE_COLOR_MAP[ext] || "#475469";
  const isFourChar = ext.length >= 4;
  return {
    label: ext,
    color,
    badgeWidth: 28,
    textX: 15,
    fontSize: isFourChar ? 8 : 9,
  };
}
