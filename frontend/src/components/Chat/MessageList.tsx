import { useEffect, useRef } from "react";
import type { ChatMessage } from "../../types";
import { MessageBubble } from "./MessageBubble";

interface MessageListProps {
  messages: ChatMessage[];
  onQuickReply?: (text: string) => void;
}

export function MessageList({ messages, onQuickReply }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="message-list">
      {messages.length === 0 && (
        <div className="message-list-empty">
          Опишите интерфейс, который хотите создать.
          <br />
          Например: &laquo;Создай страницу Новости с карточками&raquo;
        </div>
      )}
      {messages.map((msg, i) => (
        <MessageBubble key={i} message={msg} onQuickReply={onQuickReply} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
