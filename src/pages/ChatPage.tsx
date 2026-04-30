import { useEffect, useRef, useState } from "react";
import { sendChat } from "../api/chat";
import { listVideos } from "../api/videos";
import ChatMessage from "../components/ChatMessage";
import type { ChatMessage as ChatMsg, ChatSource, VideoRecord } from "../types";

interface UIMessage {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
}

export default function ChatPage() {
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [videos, setVideos] = useState<VideoRecord[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listVideos().then(setVideos).catch(() => setVideos([]));
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || sending) return;

    const userMsg: UIMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    const history: ChatMsg[] = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const resp = await sendChat(text, history);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: resp.answer, sources: resp.sources },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Error: ${msg}` },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-full">
      {/* Sidebar de biblioteca */}
      <aside className="w-72 border-r border-pit-border bg-pit-panel/40 overflow-y-auto p-4">
        <h2 className="text-xs uppercase tracking-[0.2em] text-pit-text-dim mb-3">
          Biblioteca ({videos.length})
        </h2>
        {videos.length === 0 ? (
          <div className="text-xs text-pit-text-dim italic">
            Aun no has alimentado el modelo. Ve a <span className="text-pit-red">/feed</span> para
            agregar videos.
          </div>
        ) : (
          <ul className="space-y-2">
            {videos.map((v) => (
              <li
                key={v.id}
                className="text-xs text-pit-text-dim border border-pit-border rounded p-2 hover:bg-pit-panel-hover transition"
              >
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pit-red hover:underline font-mono break-all block mb-1"
                >
                  {v.url}
                </a>
                <p className="line-clamp-2">{v.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {/* Chat area */}
      <section className="flex-1 flex flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
          {messages.length === 0 ? (
            <EmptyState />
          ) : (
            messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} sources={m.sources} />
            ))
          )}
          {sending && (
            <div className="flex justify-start mb-4">
              <div className="bg-pit-panel border border-pit-border rounded-lg px-4 py-3 text-pit-text-dim text-sm">
                <span className="inline-flex gap-1">
                  <span className="animate-bounce">·</span>
                  <span className="animate-bounce" style={{ animationDelay: "0.15s" }}>·</span>
                  <span className="animate-bounce" style={{ animationDelay: "0.3s" }}>·</span>
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-pit-border bg-pit-panel/40 p-4">
          <div className="flex gap-3 items-end max-w-4xl mx-auto">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Pregunta sobre setups, tunings, configuraciones de coches..."
              rows={2}
              className="flex-1 bg-pit-panel border border-pit-border rounded-lg px-4 py-3 text-pit-text resize-none focus:outline-none focus:border-pit-red"
              disabled={sending}
            />
            <button
              onClick={handleSend}
              disabled={sending || !input.trim()}
              className="bg-pit-red text-white px-6 py-3 rounded-lg font-medium hover:bg-pit-red-dim disabled:opacity-50 transition"
            >
              Enviar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center text-pit-text-dim gap-4">
      <div className="text-5xl">🏁</div>
      <h2 className="text-2xl text-pit-text font-bold">PitCrew GT7</h2>
      <p className="max-w-md text-sm">
        Tu ingeniero de carreras virtual. Pregunta sobre setups, tunings o estrategias de
        Gran Turismo 7 — respondere usando los videos que hayas alimentado al modelo.
      </p>
      <p className="text-xs italic">
        Ejemplo: <span className="text-pit-red">"¿que setup recomiendas para el Nissan GT-R en Tokyo Expressway?"</span>
      </p>
    </div>
  );
}
