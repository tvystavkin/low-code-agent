# Low-Code Agent

Чат-агент для генерации JSON-конфигураций low-code конструктора интерфейсов по описанию на естественном языке.

## Стек

- **Frontend**: React 18, TypeScript, Rspack, Zod
- **Backend**: Python, FastAPI, LangChain, Qwen 3 Coder (OpenAI-compatible)

## Требования

- Node.js >= 18
- Python >= 3.10
- Доступ к OpenAI-compatible LLM API (Qwen 3 Coder)

## Установка

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Создать файл `.env` на основе шаблона:

```bash
cp .env.example .env
```

Заполнить переменные в `.env`:

```
OPENAI_API_BASE=http://your-qwen-endpoint/v1
OPENAI_API_KEY=your-key
MODEL_NAME=qwen3-coder
```

### Frontend

```bash
cd frontend
npm install
```

## Запуск

Запустить backend и frontend в отдельных терминалах:

```bash
# Терминал 1 — backend
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000

# Терминал 2 — frontend
cd frontend
npm run dev
```

Открыть http://localhost:8080

## Использование

1. Ввести описание интерфейса в текстовое поле, например: "Создай страницу Новости с карточками. При клике на карточку открывай модальное окно с деталями."
2. Агент сгенерирует JSON-конфигурацию `TLowCodeConfig`.
3. Конфигурация валидируется через Zod-схему.
4. Если валидна — отображается превью (вкладка "Превью") и сырой JSON (вкладка "JSON").
5. Если есть ошибки — показываются в панели валидации.
6. Можно уточнять и дорабатывать конфигурацию в диалоге: "Добавь фильтр по дате", "Измени layout на таблицу".

## Структура проекта

```
backend/
  main.py              — FastAPI приложение, CORS
  config.py            — загрузка переменных окружения
  routers/chat.py      — POST /api/chat
  services/agent.py    — LangChain + извлечение JSON из ответа LLM
  services/prompt.py   — системный промпт с описанием схемы
  models/schemas.py    — Pydantic-модели запросов/ответов

frontend/src/
  App.tsx              — корневой компонент (чат + превью)
  api/agent.ts         — HTTP-клиент к backend
  components/Chat/     — ChatWindow, MessageList, MessageBubble, ChatInput, LoadingIndicator
  components/Preview/  — ConfigPreview, MockRenderer, JsonViewer, ErrorBoundary
  hooks/               — useChat, useConfigValidation
  schemas/             — Zod-схемы для TLowCodeConfig
  types/               — TypeScript типы
  utils/               — извлечение JSON из текста ответа
```
