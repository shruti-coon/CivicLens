from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.complaint import (
    ComplaintCreate,
    ComplaintResponse,
    ComplaintStatusUpdate
)
from app.services import complaint_service


router = APIRouter(
    prefix="/api/complaints",
    tags=["Complaints"]
)


# Create a new complaint
@router.post(
    "/",
    response_model=ComplaintResponse,
    status_code=status.HTTP_201_CREATED
)
def create_complaint(
    complaint_data: ComplaintCreate,
    db: Session = Depends(get_db)
):
    return complaint_service.create_complaint(db, complaint_data)


# Get all complaints
@router.get("/", response_model=list[ComplaintResponse])
def get_all_complaints(db: Session = Depends(get_db)):
    return complaint_service.get_all_complaints(db)


# Get complaint by database ID
@router.get("/{complaint_id}", response_model=ComplaintResponse)
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):
    complaint = complaint_service.get_complaint_by_id(
        db, complaint_id
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint

# Update complaint status
@router.patch("/{complaint_id}/status", response_model=ComplaintResponse)
def update_complaint_status(
    complaint_id: int,
    status_data: ComplaintStatusUpdate,
    db: Session = Depends(get_db)
):
    complaint = complaint_service.update_complaint_status(
        db,
        complaint_id,
        status_data.status
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint

# Delete a complaint
@router.delete("/{complaint_id}")
def delete_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):
    complaint = complaint_service.delete_complaint(
        db,
        complaint_id
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return {
        "message": "Complaint deleted successfully",
        "complaint_id": complaint.complaint_id
    }