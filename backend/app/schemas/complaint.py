
from datetime import datetime
from typing import Optional, Literal

from pydantic import BaseModel, ConfigDict, Field


# Data received when a citizen submits a complaint
class ComplaintCreate(BaseModel):

    title: str = Field(..., min_length=5, max_length=255)
    category: str
    description: str = Field(..., min_length=10)
    location: str
    priority: str = "Medium"
    image_filename: Optional[str] = None


# Data returned by our API
class ComplaintResponse(BaseModel):

    id: int
    complaint_id: str

    # Complaint information
    title: str
    category: str
    description: str
    location: str

    # Complaint management
    priority: str
    status: str

    # AI analysis information
    department: Optional[str] = None
    classification_confidence: Optional[str] = None
    priority_reason: Optional[str] = None
    recommended_action: Optional[str] = None

    # Additional information
    image_filename: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ComplaintStatusUpdate(BaseModel):

    status: Literal["Pending", "In Progress", "Resolved"]
