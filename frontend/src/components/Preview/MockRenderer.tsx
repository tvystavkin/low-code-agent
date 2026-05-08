import type { TLowCodeConfig, TLowCodeLayout, TLowCodePage, TLowCodeAction, TLowCodeSource } from "../../types";

interface MockRendererProps {
  config: TLowCodeConfig;
}

function SourceCard({ source }: { source: TLowCodeSource }) {
  return (
    <div className="mock-card mock-source">
      <div className="mock-card-label">API Source</div>
      <div className="mock-card-title">{source.name || source.code}</div>
      <div className="mock-card-url">{source.url}</div>
      <div className="mock-endpoints">
        {source.endpoints.map((ep) => (
          <span key={ep.code} className="mock-endpoint-badge">
            {ep.method} {ep.url}
          </span>
        ))}
      </div>
    </div>
  );
}

function ActionCard({ action }: { action: TLowCodeAction }) {
  const typeColors: Record<string, string> = {
    async: "#3b82f6",
    component: "#8b5cf6",
    notification: "#f59e0b",
    refreshQuery: "#10b981",
  };

  return (
    <div className="mock-card mock-action">
      <span className="mock-action-type" style={{ backgroundColor: typeColors[action.type] || "#6b7280" }}>
        {action.type}
      </span>
      <span className="mock-card-title">{action.name}</span>
      {"kind" in action && <span className="mock-action-kind">{action.kind}</span>}
    </div>
  );
}

function LayoutPreview({ layout }: { layout: TLowCodeLayout }) {
  if (layout.kind === "table") {
    return (
      <div className="mock-card mock-layout">
        <div className="mock-card-label">Layout: Table</div>
        <div className="mock-card-title">{layout.code}</div>
        <table className="mock-table">
          <thead>
            <tr>
              {layout.columns.map((col) => (
                <th key={col.key}>{col.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((row) => (
              <tr key={row}>
                {layout.columns.map((col) => (
                  <td key={col.key}>
                    <div className="mock-skeleton" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {layout.filters && <div className="mock-filters-badge">Filters enabled</div>}
      </div>
    );
  }

  return (
    <div className="mock-card mock-layout">
      <div className="mock-card-label">Layout: Card List</div>
      <div className="mock-card-title">{layout.code}</div>
      <div className="mock-card-grid">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="mock-card-placeholder">
            <div className="mock-skeleton" style={{ width: "60%", height: 12 }} />
            <div className="mock-skeleton" style={{ width: "100%", height: 8 }} />
            <div className="mock-skeleton" style={{ width: "80%", height: 8 }} />
          </div>
        ))}
      </div>
      {layout.filters && <div className="mock-filters-badge">Filters enabled</div>}
    </div>
  );
}

function PagePreview({ page }: { page: TLowCodePage }) {
  const title = page.bindings?.title?.type === "value" ? String(page.bindings.title.value) : page.name;
  const childLayout = page.bindings?.children;

  return (
    <div className="mock-card mock-page">
      <div className="mock-card-label">Page</div>
      <div className="mock-page-header">
        <h3>{title}</h3>
        {page.route && <span className="mock-route">{page.route}</span>}
      </div>
      {page.bindings?.actionsContent?.type === "value" && (
        <div className="mock-page-actions">
          {(page.bindings.actionsContent.value as Array<{ bindings?: { text?: { value?: unknown } } }>).map(
            (btn, i) => (
              <button key={i} className="mock-btn">
                {btn.bindings?.text?.value ? String(btn.bindings.text.value) : `Button ${i + 1}`}
              </button>
            )
          )}
        </div>
      )}
      {childLayout && childLayout.type === "layout" && (
        <div className="mock-page-child">
          Layout: {childLayout.kind}
          {childLayout.layoutCode && ` (${childLayout.layoutCode})`}
        </div>
      )}
    </div>
  );
}

export function MockRenderer({ config }: MockRendererProps) {
  return (
    <div className="mock-renderer">
      {config.pages.length > 0 && (
        <section className="mock-section">
          <h3 className="mock-section-title">Pages ({config.pages.length})</h3>
          {config.pages.map((page) => (
            <PagePreview key={page.code} page={page} />
          ))}
        </section>
      )}

      {config.layouts.length > 0 && (
        <section className="mock-section">
          <h3 className="mock-section-title">Layouts ({config.layouts.length})</h3>
          {config.layouts.map((layout) => (
            <LayoutPreview key={layout.code} layout={layout} />
          ))}
        </section>
      )}

      {config.actions.length > 0 && (
        <section className="mock-section">
          <h3 className="mock-section-title">Actions ({config.actions.length})</h3>
          <div className="mock-actions-list">
            {config.actions.map((action) => (
              <ActionCard key={action.code} action={action} />
            ))}
          </div>
        </section>
      )}

      {config.sources.length > 0 && (
        <section className="mock-section">
          <h3 className="mock-section-title">Sources ({config.sources.length})</h3>
          {config.sources.map((source) => (
            <SourceCard key={source.code} source={source} />
          ))}
        </section>
      )}
    </div>
  );
}
