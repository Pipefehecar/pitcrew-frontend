import { useEffect, useState } from "react";
import { getConfig, setProvider } from "../api/config";
import type { ConfigResponse, ProviderName } from "../types";

const PROVIDER_LABELS: Record<string, string> = {
  claude: "Claude",
  openai: "OpenAI",
  gemini: "Gemini",
  ollama: "Ollama",
};

export default function ProviderSelector() {
  const [config, setConfig] = useState<ConfigResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getConfig().then(setConfig).catch(() => setConfig(null));
  }, []);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLoading(true);
    try {
      const next = await setProvider(e.target.value as ProviderName);
      setConfig(next);
    } catch (err) {
      alert(`No se pudo cambiar el provider: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  if (!config) {
    return <div className="text-xs text-pit-text-dim">cargando...</div>;
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-pit-text-dim uppercase tracking-wider">LLM</span>
      <select
        value={config.provider}
        onChange={handleChange}
        disabled={loading}
        className="bg-pit-panel-hover border border-pit-border text-pit-text text-sm rounded-md px-3 py-1.5 focus:outline-none focus:border-pit-red disabled:opacity-50"
      >
        {config.available_providers.map((p) => (
          <option key={p} value={p}>
            {PROVIDER_LABELS[p] ?? p}
          </option>
        ))}
      </select>
      <span className="text-xs text-pit-text-dim hidden md:inline" title={config.model}>
        {config.model.length > 28 ? config.model.slice(0, 28) + "…" : config.model}
      </span>
    </div>
  );
}
