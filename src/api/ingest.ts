import { api } from "./client";
import type { PreviewItem } from "../types";

export async function previewIngest(urls: string[]): Promise<PreviewItem[]> {
  const { data } = await api.post<PreviewItem[]>("/api/ingest/preview", { urls });
  return data;
}

export async function approveJobs(jobIds: string[]): Promise<{ indexed: unknown[]; skipped: unknown[] }> {
  const { data } = await api.post("/api/ingest/approve", { job_ids: jobIds });
  return data;
}

export async function rejectJobs(jobIds: string[]): Promise<{ rejected: string[] }> {
  const { data } = await api.post("/api/ingest/reject", { job_ids: jobIds });
  return data;
}

export async function listPending(): Promise<PreviewItem[]> {
  const { data } = await api.get<PreviewItem[]>("/api/ingest/pending");
  return data;
}
