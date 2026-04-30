import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { previewIngest, approveJobs, rejectJobs } from "../api/ingest";
import FeedingAnimation from "../components/FeedingAnimation";
import PreviewCard from "../components/PreviewCard";
import type { PreviewItem } from "../types";

export default function FeedPage() {
  const [rawText, setRawText] = useState("");
  const [processing, setProcessing] = useState(false);
  const [previews, setPreviews] = useState<PreviewItem[]>([]);
  const [actionBusy, setActionBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseUrls = (text: string): string[] =>
    text
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && /^https?:\/\//.test(l));

  const handleProcess = async () => {
    const urls = parseUrls(rawText);
    if (urls.length === 0) {
      setError("Pega al menos una URL valida (debe empezar con http/https).");
      return;
    }
    setError(null);
    setProcessing(true);
    setPreviews([]);

    try {
      const items = await previewIngest(urls);
      setPreviews(items);
      setRawText("");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Error procesando: ${msg}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setRawText(text);
  };

  const removePreview = (jobId: string) => {
    setPreviews((prev) => prev.filter((p) => p.job_id !== jobId));
  };

  const handleApprove = async (item: PreviewItem) => {
    setActionBusy(true);
    try {
      await approveJobs([item.job_id]);
      removePreview(item.job_id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`No se pudo aprobar: ${msg}`);
    } finally {
      setActionBusy(false);
    }
  };

  const handleReject = async (item: PreviewItem) => {
    setActionBusy(true);
    try {
      await rejectJobs([item.job_id]);
      removePreview(item.job_id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`No se pudo rechazar: ${msg}`);
    } finally {
      setActionBusy(false);
    }
  };

  const approveAllRelevant = async () => {
    const ids = previews
      .filter((p) => p.is_relevant && p.status !== "error")
      .map((p) => p.job_id);
    if (ids.length === 0) return;
    setActionBusy(true);
    try {
      await approveJobs(ids);
      setPreviews((prev) => prev.filter((p) => !ids.includes(p.job_id)));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Error en batch approve: ${msg}`);
    } finally {
      setActionBusy(false);
    }
  };

  const relevantCount = previews.filter((p) => p.is_relevant).length;

  return (
    <div className="h-full overflow-y-auto px-6 py-8 max-w-5xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-pit-text mb-2">
          Alimentar el modelo
        </h1>
        <p className="text-pit-text-dim text-sm">
          Pega URLs de TikTok (uno por linea). El sistema descargara, transcribira, analizara
          relevancia y resumira cada uno antes de pedirte aprobacion.
        </p>
      </header>

      {/* Input area */}
      <section className="bg-pit-panel border border-pit-border rounded-xl p-5 mb-6">
        <textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          rows={6}
          placeholder="https://www.tiktok.com/@user/video/123...&#10;https://www.tiktok.com/@user/video/456..."
          className="w-full bg-pit-bg border border-pit-border rounded-lg px-4 py-3 text-sm text-pit-text font-mono resize-y focus:outline-none focus:border-pit-red"
          disabled={processing}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <label className="text-xs text-pit-text-dim cursor-pointer hover:text-pit-text">
            Subir .txt
            <input
              type="file"
              accept=".txt"
              onChange={handleFile}
              className="hidden"
              disabled={processing}
            />
          </label>
          <button
            onClick={handleProcess}
            disabled={processing || !rawText.trim()}
            className="bg-pit-red text-white px-6 py-2.5 rounded-lg font-medium hover:bg-pit-red-dim disabled:opacity-50 transition"
          >
            {processing ? "Procesando..." : "Procesar"}
          </button>
        </div>
        {error && (
          <div className="mt-3 text-xs text-pit-red bg-pit-red/10 border border-pit-red/30 rounded p-2">
            {error}
          </div>
        )}
      </section>

      {/* Animation while processing */}
      <AnimatePresence>
        {processing && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6"
          >
            <FeedingAnimation />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Previews */}
      {previews.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-pit-text">
              {previews.length} preview{previews.length !== 1 ? "s" : ""} listos
            </h2>
            {relevantCount > 0 && (
              <button
                onClick={approveAllRelevant}
                disabled={actionBusy}
                className="text-sm bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 px-4 py-2 rounded-md hover:bg-emerald-500/25 disabled:opacity-50 transition"
              >
                Aprobar las {relevantCount} relevantes
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {previews.map((item) => (
              <PreviewCard
                key={item.job_id}
                item={item}
                onApprove={() => handleApprove(item)}
                onReject={() => handleReject(item)}
                busy={actionBusy}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
