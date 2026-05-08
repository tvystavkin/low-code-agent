import { useState } from "react";
import type { TLowCodeConfig } from "../../types";
import { ErrorBoundary } from "./ErrorBoundary";
import { MockRenderer } from "./MockRenderer";
import { JsonViewer } from "./JsonViewer";

interface ConfigPreviewProps {
  config: TLowCodeConfig | null;
  configJson: string | null;
}

type Tab = "preview" | "json";

export function ConfigPreview({ config, configJson }: ConfigPreviewProps) {
  const [activeTab, setActiveTab] = useState<Tab>("preview");

  if (!config && !configJson) {
    return (
      <div className="config-preview-empty">
        <p>Здесь появится превью сгенерированной конфигурации</p>
      </div>
    );
  }

  return (
    <div className="config-preview">
      <div className="config-preview-tabs">
        <button
          className={`tab ${activeTab === "preview" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("preview")}
          disabled={!config}
        >
          Превью
        </button>
        <button
          className={`tab ${activeTab === "json" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("json")}
          disabled={!configJson}
        >
          JSON
        </button>
      </div>

      <div className="config-preview-content">
        {activeTab === "preview" && config && (
          <ErrorBoundary resetKey={JSON.stringify(config)}>
            <MockRenderer config={config} />
          </ErrorBoundary>
        )}
        {activeTab === "json" && configJson && <JsonViewer json={configJson} />}
      </div>
    </div>
  );
}
