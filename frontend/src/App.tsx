import { ChatWindow } from "./components/Chat/ChatWindow";
import { ConfigPreview } from "./components/Preview/ConfigPreview";
import { ValidationErrors } from "./components/ValidationErrors";
import { useChat } from "./hooks/useChat";

export function App() {
  const { messages, isLoading, currentConfig, currentConfigJson, validationErrors, sendMessage, clearChat } = useChat();

  return (
    <div className="app">
      <div className="app-chat">
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onSend={sendMessage}
          onClear={clearChat}
        />
      </div>
      <div className="app-preview">
        {validationErrors && <ValidationErrors errors={validationErrors} />}
        <ConfigPreview config={currentConfig} configJson={currentConfigJson} />
      </div>
    </div>
  );
}
