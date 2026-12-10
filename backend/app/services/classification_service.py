import re


CATEGORY_RULES = {
    "Road Damage": [
        "pothole", "road", "street damage", "broken road",
        "crack", "footpath", "sidewalk"
    ],

    "Garbage": [
        "garbage", "waste", "trash", "rubbish",
        "dump", "overflowing bin", "overflowing garbage",
        "overflowing"
    ],

    "Water Supply": [
        "water", "water shortage", "water leakage",
        "pipeline", "water supply", "drinking water"
    ],

    "Drainage": [
        "drain", "sewage", "sewer", "flooding",
        "waterlogging", "blocked drain"
    ],

    "Streetlight": [
        "streetlight", "street light", "lamp",
        "dark street", "electric pole"
    ],

    "Electrical Hazard": [
    "exposed electrical wires",
    "exposed wires",
    "live wire",
    "live wires",
    "electrical hazard",
    "electric shock",
    "electrocuted",
    "electrocution",
    "electrocute",
    "shock hazard",
    "sparking wires",
    "hanging wires",
    "broken electrical cable"
],
    "Public Infrastructure": [
        "building", "park", "public property",
        "bench", "bus stop"
    ]
}


DEPARTMENT_MAP = {
    "Road Damage": "Public Works Department",
    "Garbage": "Sanitation Department",
    "Water Supply": "Water Supply Department",
    "Drainage": "Drainage and Sewerage Department",
    "Streetlight": "Electrical Department",
    "Electrical Hazard": "Electrical Department",
    "Public Infrastructure": "Municipal Engineering Department",
    "Other": "Municipal Administration"
}


def classify_complaint(title: str, description: str):

    text = f"{title} {description}".lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)

    category_scores = {}

    for category, keywords in CATEGORY_RULES.items():

        score = sum(
            1 for keyword in keywords
            if keyword in text
        )

        category_scores[category] = score

    best_category = max(
        category_scores,
        key=category_scores.get
    )

    if category_scores[best_category] == 0:
        best_category = "Other"

    department = DEPARTMENT_MAP[best_category]

    score = category_scores.get(best_category, 0)

    return {
        "category": best_category,
        "department": department,
        "confidence": (
            "High" if score >= 2
            else "Moderate" if score == 1
            else "Low"
        )
    }