from app.services.ai_analysis_service import analyze_complaint


def generate_assistant_response(message: str):
    text = message.strip()
    lower_text = text.lower()

    if not text:
        return {
            "reply": "Please describe your civic concern so I can help.",
            "analysis": None
        }

    # 1. Greetings
    greetings = ["hi", "hello", "hey", "good morning", "good evening"]

    if lower_text in greetings:
        return {
            "reply": (
                "Hello! Welcome to CivicLens Intelligence. "
                "I can help you understand civic issues, identify "
                "the responsible department, assess urgency, and "
                "prepare complaint reports. What would you like help with?"
            ),
            "analysis": None
        }

    # 2. Help requests
    if lower_text in ["help", "what can you do?", "what can you do"]:
        return {
            "reply": (
                "I can help you with:\n\n"
                "1. Identifying civic issues and their categories.\n"
                "2. Finding the likely responsible department.\n"
                "3. Assessing complaint priority.\n"
                "4. Suggesting practical next steps.\n"
                "5. Understanding how to report civic problems.\n\n"
                "Describe your issue to get started!"
            ),
            "analysis": None
        }

    # 3. General civic guidance
    guidance_keywords = [
        "how to report",
        "how do i report",
        "where can i report",
        "how can i complain",
        "how to complain"
    ]

    if any(keyword in lower_text for keyword in guidance_keywords):
        return {
            "reply": (
                "You can report a civic issue through CivicLens:\n\n"
                "1. Open the Report Issue page.\n"
                "2. Enter a clear complaint title.\n"
                "3. Select the issue category.\n"
                "4. Describe the problem and its location.\n"
                "5. Submit your complaint.\n\n"
                "CivicLens will analyze the complaint and suggest "
                "a responsible department and priority. "
                "Please provide accurate location details."
            ),
            "analysis": None
        }

    # 4. Analyze a possible civic complaint
    analysis = analyze_complaint(
        title=text[:255],
        description=text
    )

    category = analysis["category"]
    department = analysis["department"]
    priority = analysis["priority"]
    confidence = analysis["classification_confidence"]
    reason = analysis["priority_reason"]
    recommendation = analysis["recommended_action"]

    reply = (
        "I've analyzed your civic concern.\n\n"
        f"**Detected Category:** {category}\n"
        f"**Responsible Department:** {department}\n"
        f"**Suggested Priority:** {priority}\n"
        f"**Classification Confidence:** {confidence}\n\n"
        f"**Priority Reason:** {reason}\n\n"
        f"**Recommended Action:** {recommendation}\n\n"
        "This is a preliminary, rule-based assessment and "
        "not an official government decision. "
        "You can submit this issue through the Report Issue page."
    )

    return {
        "reply": reply,
        "analysis": analysis
    }