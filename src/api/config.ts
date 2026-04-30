import { api } from "./client";
import type { ConfigResponse, ProviderName } from "../types";

export async function getConfig(): Promise<ConfigResponse> {
  const { data } = await api.get<ConfigResponse>("/api/config");
  return data;
}

export async function setProvider(provider: ProviderName): Promise<ConfigResponse> {
  const { data } = await api.post<ConfigResponse>("/api/config/provider", { provider });
  return data;
}
