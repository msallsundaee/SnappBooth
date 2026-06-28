export interface PreviewData {
  dataUrl: string;
  filter: string;
  mode: "single" | "strip";
  filterLabel: string;
}

// Module-level store — persists across client-side navigation without any
// storage size limit. sessionStorage is only used as a secondary fallback.
let _inMemoryPreview: PreviewData | null = null;

const SS_KEY = "snapbooth_preview";

export function setPreviewData(data: PreviewData): void {
  // Always set in-memory first (reliable, no size limit)
  _inMemoryPreview = data;

  // Try sessionStorage too, but don't rely on it (may fail on large images)
  try {
    sessionStorage.setItem(SS_KEY, JSON.stringify(data));
  } catch {
    // Quota exceeded — in-memory fallback is enough
  }
}

export function getPreviewData(): PreviewData | null {
  // In-memory is the primary source
  if (_inMemoryPreview) return _inMemoryPreview;

  // Fallback: try sessionStorage (e.g. hard refresh)
  try {
    const raw = sessionStorage.getItem(SS_KEY);
    return raw ? (JSON.parse(raw) as PreviewData) : null;
  } catch {
    return null;
  }
}

export function clearPreviewData(): void {
  _inMemoryPreview = null;
  try {
    sessionStorage.removeItem(SS_KEY);
  } catch {
    // ignore
  }
}
