import { motion } from "framer-motion";
import type { PreviewItem } from "../types";

interface Props {
  item: PreviewItem;
  onApprove: () => void;
  onReject: () => void;
  busy?: boolean;
}

export default function PreviewCard({ item, onApprove, onReject, busy }: Props) {
  const isError = item.status === "error";
  const dim = !item.is_relevant && !isError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`bg-pit-panel border rounded-lg p-5 flex flex-col gap-4 ${
        isError
          ? "border-pit-red/60"
          : dim
            ? "border-pit-border opacity-70"
            : "border-pit-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-pit-red hover:underline text-sm font-mono break-all"
        >
          {item.url}
        </a>
        <Badge isError={isError} relevant={item.is_relevant} />
      </div>

      {item.relevance_reason && (
        <div className="text-xs text-pit-text-dim italic">
          {item.relevance_reason}
          {!isError && (
            <span className="ml-2 text-pit-text-dim/60">
              (confianza {(item.relevance_confidence * 100).toFixed(0)}%)
            </span>
          )}
        </div>
      )}

      {item.summary && (
        <div className="text-sm text-pit-text whitespace-pre-wrap leading-relaxed bg-pit-bg/60 rounded-md p-3 max-h-64 overflow-y-auto">
          {item.summary}
        </div>
      )}

      {item.error && (
        <div className="text-xs text-pit-red bg-pit-red/10 border border-pit-red/30 rounded p-2">
          {item.error}
        </div>
      )}

      <div className="flex gap-3 justify-end pt-2">
        <button
          onClick={onReject}
          disabled={busy}
          className="px-4 py-2 rounded-md text-sm border border-pit-border text-pit-text-dim hover:text-pit-text hover:bg-pit-panel-hover disabled:opacity-50 transition"
        >
          Rechazar
        </button>
        <button
          onClick={onApprove}
          disabled={busy || isError}
          className="px-4 py-2 rounded-md text-sm bg-pit-red text-white font-medium hover:bg-pit-red-dim disabled:opacity-50 transition"
        >
          {dim ? "Aprobar igual" : "Aprobar"}
        </button>
      </div>
    </motion.div>
  );
}

function Badge({ isError, relevant }: { isError: boolean; relevant: boolean }) {
  if (isError) {
    return (
      <span className="text-xs px-2 py-1 rounded bg-pit-red/20 text-pit-red border border-pit-red/40 whitespace-nowrap">
        ERROR
      </span>
    );
  }
  if (relevant) {
    return (
      <span className="text-xs px-2 py-1 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 whitespace-nowrap">
        ✓ Relevante
      </span>
    );
  }
  return (
    <span className="text-xs px-2 py-1 rounded bg-pit-border/40 text-pit-text-dim border border-pit-border whitespace-nowrap">
      ✕ No relevante
    </span>
  );
}
