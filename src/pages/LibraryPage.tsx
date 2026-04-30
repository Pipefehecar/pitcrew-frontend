import { useEffect, useState } from "react";
import { listVideos, deleteVideo } from "../api/videos";
import VideoCard from "../components/VideoCard";
import type { VideoRecord } from "../types";

export default function LibraryPage() {
  const [videos, setVideos] = useState<VideoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    try {
      setVideos(await listVideos());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar este video y todos sus chunks del indice?")) return;
    setBusyId(id);
    try {
      await deleteVideo(id);
      setVideos((prev) => prev.filter((v) => v.id !== id));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      alert(`No se pudo eliminar: ${msg}`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="h-full overflow-y-auto px-6 py-8 max-w-6xl mx-auto w-full">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-pit-text mb-2">Biblioteca</h1>
        <p className="text-pit-text-dim text-sm">
          Videos indexados en el RAG. {videos.length} en total.
        </p>
      </header>

      {loading ? (
        <div className="text-pit-text-dim text-sm">Cargando...</div>
      ) : videos.length === 0 ? (
        <div className="border border-dashed border-pit-border rounded-xl p-12 text-center text-pit-text-dim">
          <div className="text-3xl mb-2">📭</div>
          <p>Aun no hay videos indexados.</p>
          <p className="text-xs mt-2">
            Ve a <span className="text-pit-red font-medium">Feed</span> para alimentar el modelo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((v) => (
            <VideoCard
              key={v.id}
              video={v}
              onDelete={() => handleDelete(v.id)}
              busy={busyId === v.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
