from fastapi import APIRouter, HTTPException

from app.schemas.assistant import (
    AssistantChatRequest,
    AssistantChatResponse
)

from app.services.assistant_service import (
    generate_assistant_response
)


router = APIRouter(
    prefix="/api/assistant",
    tags=["AI Assistant"]
)


@router.post(
    "/chat",
    response_model=AssistantChatResponse
)
def chat_with_assistant(
    request: AssistantChatRequest
):
    try:
        result = generate_assistant_response(
            request.message
        )

        return result

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Assistant processing failed: {str(error)}"
        )