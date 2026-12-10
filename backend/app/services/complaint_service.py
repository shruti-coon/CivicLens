from datetime import datetime
from uuid import uuid4

from sqlalchemy.orm import Session

from app.models.complaint import Complaint
from app.schemas.complaint import ComplaintCreate

from app.services.ai_analysis_service import analyze_complaint


def create_complaint(db: Session, complaint_data: ComplaintCreate):

    # Generate unique complaint reference
    complaint_reference = (
        f"CL-{datetime.now().year}-{uuid4().hex[:8].upper()}"
    )

    # Run CivicLens AI analysis
    ai_result = analyze_complaint(
        complaint_data.title,
        complaint_data.description
    )

    # Prepare complaint data
    complaint = Complaint(
        complaint_id=complaint_reference,

        title=complaint_data.title,
        description=complaint_data.description,
        location=complaint_data.location,

        # AI-generated classification and priority
        category=ai_result["category"],
        priority=ai_result["priority"],
        department=ai_result["department"],

        classification_confidence=ai_result[
            "classification_confidence"
        ],

        priority_reason=ai_result["priority_reason"],
        recommended_action=ai_result["recommended_action"],

        image_filename=complaint_data.image_filename,

        status="Pending"
    )

    # Save to database
    try:
        db.add(complaint)
        db.commit()
        db.refresh(complaint)

    except Exception:
        db.rollback()
        raise

    return complaint


def get_all_complaints(db: Session):

    return (
        db.query(Complaint)
        .order_by(Complaint.created_at.desc())
        .all()
    )


def get_complaint_by_id(db: Session, complaint_id: int):

    return (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )


def get_complaint_by_reference(db: Session, reference: str):

    return (
        db.query(Complaint)
        .filter(Complaint.complaint_id == reference)
        .first()
    )


def update_complaint_status(
    db: Session,
    complaint_id: int,
    new_status: str
):

    complaint = get_complaint_by_id(db, complaint_id)

    if complaint is None:
        return None

    complaint.status = new_status

    db.commit()
    db.refresh(complaint)

    return complaint


def delete_complaint(db: Session, complaint_id: int):

    complaint = get_complaint_by_id(db, complaint_id)

    if complaint is None:
        return None

    db.delete(complaint)
    db.commit()

    return complaint