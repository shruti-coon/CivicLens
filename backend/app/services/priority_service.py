import re


PRIORITY_RULES = {
    "Critical": [
    "life threatening",
    "emergency",
    "fire",
    "electrocution",
    "electrocuted",
    "could get electrocuted",
    "risk of electrocution",
    "electric shock",
    "shock hazard",
    "gas leak",
    "building collapse",
    "major accident"
],
    "High": [
        "accident",
        "dangerous",
        "severe",
        "overflowing sewage",
        "major leakage",
        "exposed wires",
        "exposed electrical wires",
        "live wire",
        "sparking wires",
        "blocked main road",
        "water contamination"
    ],

    "Medium": [
        "broken",
        "damaged",
        "leaking",
        "pothole",
        "garbage",
        "streetlight",
        "water shortage",
        "overflowing"
    ]
}


def detect_priority(title: str, description: str):

    text = f"{title} {description}".lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)

    for priority in ["Critical", "High", "Medium"]:

        for keyword in PRIORITY_RULES[priority]:

            if keyword in text:
                return {
                    "priority": priority,
                    "reason": f"Detected risk indicator: {keyword}"
                }

    return {
        "priority": "Low",
        "reason": "No significant risk indicators detected."
    }