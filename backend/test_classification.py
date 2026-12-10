from app.services.classification_service import classify_complaint
from app.services.priority_service import detect_priority


complaint = {
    "title": "Large pothole near main road",
    "description": (
        "A large pothole is causing traffic congestion "
        "and could lead to serious accidents."
    )
}

classification = classify_complaint(
    complaint["title"],
    complaint["description"]
)

priority = detect_priority(
    complaint["title"],
    complaint["description"]
)

print("\n========== CIVICLENS AI ANALYSIS ==========")

print("\nCOMPLAINT:")
print(complaint["title"])

print("\nCLASSIFICATION:")
print(classification)

print("\nPRIORITY:")
print(priority)

print("\n===========================================")