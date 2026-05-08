import type { ChatMessage } from "../../types";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`message-bubble ${isUser ? "message-user" : "message-assistant"}`}>
      <div className="message-role">{isUser ? "Вы" : "Агент"}</div>
      <div className="message-content">
        {message.content.split("\n").map((line, i) => (
          <span key={i}>
            {line}
            {i < message.content.split("\n").length - 1 && <br />}
          </span>
        ))}
      </div>
      {message.configJson && (
        <div className="message-config-badge">JSON-конфиг сгенерирован</div>
      )}
    </div>
  );
}
