import type { ChatMessage } from "../../types";

interface MessageBubbleProps {
  message: ChatMessage;
  onQuickReply?: (text: string) => void;
}

function ResponseTypeIndicator({ type }: { type: ChatMessage["responseType"] }) {
  switch (type) {
    case "question":
      return <div className="message-type-badge message-type-question">Уточнение</div>;
    case "recommendation":
      return <div className="message-type-badge message-type-recommendation">Рекомендация</div>;
    default:
      return null;
  }
}

export function MessageBubble({ message, onQuickReply }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const responseType = message.responseType ?? "text";

  const bubbleClass = [
    "message-bubble",
    isUser ? "message-user" : "message-assistant",
    !isUser && responseType !== "text" && responseType !== "config"
      ? `message-${responseType}`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={bubbleClass}>
      <div className="message-role">{isUser ? "Вы" : "Агент"}</div>
      {!isUser && <ResponseTypeIndicator type={responseType} />}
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
      {!isUser && responseType === "recommendation" && onQuickReply && (
        <div className="message-quick-replies">
          <button
            className="btn-quick-reply btn-quick-accept"
            onClick={() => onQuickReply("Да, примени эти улучшения")}
          >
            Да, примени
          </button>
          <button
            className="btn-quick-reply btn-quick-decline"
            onClick={() => onQuickReply("Нет, оставь как есть")}
          >
            Нет, оставь как есть
          </button>
        </div>
      )}
    </div>
  );
}
