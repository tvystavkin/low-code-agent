export function LoadingIndicator() {
  return (
    <div className="loading-indicator">
      <div className="loading-dots">
        <span />
        <span />
        <span />
      </div>
      <span className="loading-text">Генерация конфигурации...</span>
    </div>
  );
}
