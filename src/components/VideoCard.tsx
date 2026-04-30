import type { VideoRecord } from "../types";

interface Props {
  video: VideoRecord;
  onDelete: () => void;
  busy?: boolean;
}

export default function VideoCard({ video, onDelete, busy }: Props) {
  return (
    <div className="bg-pit-panel border border-pit-border rounded-lg p-5 flex flex-col gap-3 hover:border-pit-red/60 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-pit-red hover:underline text-sm font-mono break-all"
        >
          {video.url}
        </a>
        <span className="text-[10px] text-pit-text-dim shrink-0 mt-0.5">
          {new Date(video.created_at).toLocaleDateString()}
        </span>
      </div>
      <div className="text-sm text-pit-text whitespace-pre-wrap leading-relaxed bg-pit-bg/60 rounded-md p-3 max-h-48 overflow-y-auto">
        {video.summary}
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-pit-border">
        <span className="text-[10px] text-pit-text-dim font-mono">id: {video.id}</span>
        <button
          onClick={onDelete}
          disabled={busy}
          className="text-xs text-pit-text-dim hover:text-pit-red transition disabled:opacity-50"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
