import { api } from "./client";
import type { VideoRecord } from "../types";

export async function listVideos(): Promise<VideoRecord[]> {
  const { data } = await api.get<VideoRecord[]>("/api/videos");
  return data;
}

export async function deleteVideo(id: string): Promise<void> {
  await api.delete(`/api/videos/${encodeURIComponent(id)}`);
}
