import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables
load_dotenv()

# Initialize OpenAI client
client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

# Configurable model
MODEL_NAME = os.getenv("OPENAI_MODEL", "gpt-5.4-mini")


def generate_response(prompt: str) -> str:
    """
    Generate an AI response using the OpenAI Responses API.
    """

    if not prompt or not prompt.strip():
        raise ValueError("Prompt cannot be empty.")

    response = client.responses.create(
        model=MODEL_NAME,
        instructions=(
            "You are CivicLens AI, an intelligent civic assistance system. "
            "Provide accurate, clear, practical and responsible responses. "
            "Never invent government policies or claim that a complaint "
            "has been resolved without confirmation."
        ),
        input=prompt,
        max_output_tokens=500,
    )

    return response.output_textz