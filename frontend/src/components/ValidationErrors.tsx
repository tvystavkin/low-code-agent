import type { ZodError } from "zod";

interface ValidationErrorsProps {
  errors: ZodError;
}

export function ValidationErrors({ errors }: ValidationErrorsProps) {
  return (
    <div className="validation-errors">
      <h3>Ошибки валидации конфигурации</h3>
      <ul>
        {errors.issues.map((issue, i) => (
          <li key={i} className="validation-error-item">
            <span className="error-path">{issue.path.join(".")}</span>
            <span className="error-message">{issue.message}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
