from pprint import pprint

from app.services.ai_analysis_service import analyze_complaint


complaints = [
    {
        "title": "Large pothole near main road",
        "description": "A large pothole is causing traffic congestion and accidents."
    },
    {
        "title": "Garbage overflowing",
        "description": "Garbage has been accumulating near the residential market for several days."
    },
    {
        "title": "Exposed electrical wires",
        "description": "Exposed electrical wires are hanging near a public walkway."
    }
]


for index, complaint in enumerate(complaints, start=1):

    print(f"\n{'=' * 55}")
    print(f"COMPLAINT {index}")
    print(f"{'=' * 55}")

    print("Title:", complaint["title"])

    result = analyze_complaint(
        complaint["title"],
        complaint["description"]
    )

    pprint(result)