import re
import json

from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage, AIMessage

from config import OPENAI_API_BASE, OPENAI_API_KEY, MODEL_NAME
from models.schemas import ChatRequest, ChatResponse, ChatMessage
from services.prompt import get_system_prompt


llm = ChatOpenAI(
    model=MODEL_NAME,
    openai_api_base=OPENAI_API_BASE,
    openai_api_key=OPENAI_API_KEY,
    temperature=0.3,
)


def _to_langchain_message(msg: ChatMessage):
    if msg.role == "user":
        return HumanMessage(content=msg.content)
    return AIMessage(content=msg.content)


def _extract_json(text: str) -> str | None:
    """Extract JSON from ```json ... ``` blocks or raw JSON."""
    # Try ```json ... ``` blocks first
    pattern = r"```json\s*([\s\S]*?)```"
    matches = re.findall(pattern, text)
    for match in matches:
        try:
            parsed = json.loads(match.strip())
            if isinstance(parsed, dict) and any(
                k in parsed for k in ("sources", "actions", "layouts", "pages")
            ):
                return json.dumps(parsed, ensure_ascii=False)
        except json.JSONDecodeError:
            continue

    # Fallback: try to find raw JSON object with config keys
    brace_pattern = r"\{[\s\S]*\}"
    brace_matches = re.findall(brace_pattern, text)
    for match in brace_matches:
        try:
            parsed = json.loads(match)
            if isinstance(parsed, dict) and any(
                k in parsed for k in ("sources", "actions", "layouts", "pages")
            ):
                return json.dumps(parsed, ensure_ascii=False)
        except json.JSONDecodeError:
            continue

    return None


def _detect_response_type(text: str, has_config: bool) -> tuple[str, str]:
    """Detect response type from markers and return (type, cleaned_text)."""
    stripped = text.strip()

    if stripped.startswith("[ВОПРОС]"):
        cleaned = stripped.removeprefix("[ВОПРОС]").strip()
        return "question", cleaned

    if stripped.startswith("[РЕКОМЕНДАЦИЯ]"):
        cleaned = stripped.removeprefix("[РЕКОМЕНДАЦИЯ]").strip()
        return "recommendation", cleaned

    if has_config:
        return "config", text

    return "text", text


async def generate_config(request: ChatRequest) -> ChatResponse:
    messages = [SystemMessage(content=get_system_prompt())]

    for msg in request.history:
        messages.append(_to_langchain_message(msg))

    messages.append(HumanMessage(content=request.message))

    response = await llm.ainvoke(messages)
    response_text = response.content

    config_json = _extract_json(response_text)
    response_type, cleaned_text = _detect_response_type(response_text, config_json is not None)

    return ChatResponse(
        message=cleaned_text,
        config_json=config_json,
        response_type=response_type,
    )
