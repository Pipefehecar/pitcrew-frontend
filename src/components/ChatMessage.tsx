import type { ChatSource } from "../types";

interface Props {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
}

export default function ChatMessage({ role, content, sources }: Props) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`max-w-[80%] rounded-lg px-4 py-3 ${
          isUser
            ? "bg-pit-red text-white"
            : "bg-pit-panel border border-pit-border text-pit-text"
        }`}
      >
        <div className="whitespace-pre-wrap leading-relaxed">{content}</div>

        {!isUser && sources && sources.length > 0 && (
          <div className="mt-3 pt-3 border-t border-pit-border">
            <div className="text-xs text-pit-text-dim uppercase tracking-wider mb-2">
              Fuentes
            </div>
            <ul className="space-y-1">
              {sources.map((s) => (
                <li key={s.video_id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-pit-red hover:underline truncate block"
                    title={s.snippet}
                  >
                    {s.url}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
