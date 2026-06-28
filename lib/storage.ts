import { get, set, del } from "idb-keyval";

export interface SavedPhoto {
  id: string;
  dataUrl: string;
  filter: string;
  mode: "single" | "strip";
  createdAt: string;
}

const KEY = "snapbooth_photos";

export async function getPhotos(): Promise<SavedPhoto[]> {
  if (typeof window === "undefined") return [];
  try {
    const raw = await get<SavedPhoto[]>(KEY);
    return raw || [];
  } catch {
    return [];
  }
}

export async function savePhoto(
  dataUrl: string,
  filter: string,
  mode: "single" | "strip"
): Promise<SavedPhoto> {
  const photo: SavedPhoto = {
    id: `photo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    dataUrl,
    filter,
    mode,
    createdAt: new Date().toISOString(),
  };
  const existing = await getPhotos();
  await set(KEY, [photo, ...existing]);
  return photo;
}

export async function deletePhoto(id: string): Promise<void> {
  const existing = await getPhotos();
  const updated = existing.filter((p) => p.id !== id);
  await set(KEY, updated);
}

export async function clearPhotos(): Promise<void> {
  await del(KEY);
}
