from app.services.classification_service import classify_complaint
from app.services.priority_service import detect_priority


def generate_recommendation(category: str, priority: str):

    recommendations = {
        "Road Damage": "Inspect the damaged road and arrange necessary repairs.",
        "Garbage": "Arrange waste collection and inspect the affected area.",
        "Water Supply": "Inspect the water supply network and resolve the disruption.",
        "Drainage": "Inspect the drainage system and clear any blockage.",
        "Streetlight": "Inspect the electrical infrastructure and restore lighting.",
        "Electrical Hazard": "Secure the affected area and arrange an urgent electrical safety inspection.",
        "Public Infrastructure": "Inspect the affected public infrastructure.",
        "Other": "Forward the complaint to the appropriate municipal authority."
    }

    action = recommendations.get(category, recommendations["Other"])

    if priority == "Critical":
        action = "URGENT: Escalate immediately. " + action

    elif priority == "High":
        action = "Prioritize inspection. " + action

    return action


def analyze_complaint(title: str, description: str):

    classification = classify_complaint(title, description)
    priority = detect_priority(title, description)

    return {
        "category": classification["category"],
        "department": classification["department"],
        "classification_confidence": classification["confidence"],
        "priority": priority["priority"],
        "priority_reason": priority["reason"],
        "recommended_action": generate_recommendation(
            classification["category"],
            priority["priority"]
        )
    }