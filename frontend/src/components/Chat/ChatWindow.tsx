import type { ChatMessage } from "../../types";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { LoadingIndicator } from "./LoadingIndicator";

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSend: (text: string) => void;
  onClear: () => void;
}

export function ChatWindow({ messages, isLoading, onSend, onClear }: ChatWindowProps) {
  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>Low-Code Agent</h2>
        {messages.length > 0 && (
          <button className="btn-clear" onClick={onClear}>
            Очистить
          </button>
        )}
      </div>
      <MessageList messages={messages} onQuickReply={!isLoading ? onSend : undefined} />
      {isLoading && <LoadingIndicator />}
      <ChatInput onSend={onSend} disabled={isLoading} />
    </div>
  );
}
