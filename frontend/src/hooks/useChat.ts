import { useState, useCallback } from "react";
import type { ChatMessage, TLowCodeConfig } from "../types";
import { sendMessage as apiSendMessage } from "../api/agent";
import { extractJsonFromResponse } from "../utils/parseResponse";
import { lowCodeConfigSchema } from "../schemas/lowCodeConfig";
import type { ZodError } from "zod";

interface UseChatReturn {
  messages: ChatMessage[];
  isLoading: boolean;
  currentConfig: TLowCodeConfig | null;
  currentConfigJson: string | null;
  validationErrors: ZodError | null;
  sendMessage: (text: string) => Promise<void>;
  clearChat: () => void;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentConfig, setCurrentConfig] = useState<TLowCodeConfig | null>(null);
  const [currentConfigJson, setCurrentConfigJson] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<ZodError | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    const userMessage: ChatMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setValidationErrors(null);

    try {
      const allMessages = [...messages, userMessage];
      const response = await apiSendMessage(text, allMessages);

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: response.message,
        configJson: response.config_json,
        responseType: response.response_type,
      };
      setMessages((prev) => [...prev, assistantMessage]);

      // Try to extract and validate config
      const jsonStr = response.config_json ?? extractJsonFromResponse(response.message);
      if (jsonStr) {
        setCurrentConfigJson(jsonStr);
        try {
          const parsed = JSON.parse(jsonStr);
          const result = lowCodeConfigSchema.safeParse(parsed);
          if (result.success) {
            setCurrentConfig(result.data as TLowCodeConfig);
            setValidationErrors(null);
          } else {
            setCurrentConfig(null);
            setValidationErrors(result.error);
          }
        } catch {
          setCurrentConfig(null);
          setCurrentConfigJson(jsonStr);
        }
      }
    } catch (err) {
      const errorMessage: ChatMessage = {
        role: "assistant",
        content: `Error: ${err instanceof Error ? err.message : "Unknown error"}`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setCurrentConfig(null);
    setCurrentConfigJson(null);
    setValidationErrors(null);
  }, []);

  return {
    messages,
    isLoading,
    currentConfig,
    currentConfigJson,
    validationErrors,
    sendMessage,
    clearChat,
  };
}
