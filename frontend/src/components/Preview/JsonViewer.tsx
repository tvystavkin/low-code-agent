import { useState } from "react";

interface JsonViewerProps {
  json: string;
}

export function JsonViewer({ json }: JsonViewerProps) {
  const [copied, setCopied] = useState(false);

  let formatted: string;
  try {
    formatted = JSON.stringify(JSON.parse(json), null, 2);
  } catch {
    formatted = json;
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="json-viewer">
      <div className="json-viewer-header">
        <span>JSON Config</span>
        <button className="btn-copy" onClick={handleCopy}>
          {copied ? "Скопировано!" : "Копировать"}
        </button>
      </div>
      <pre className="json-viewer-code">{formatted}</pre>
    </div>
  );
}
