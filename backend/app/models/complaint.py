
from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from app.db.session import Base


class Complaint(Base):

    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_id = Column(
        String(50),
        unique=True,
        index=True,
        nullable=False
    )

    # Complaint information
    title = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    location = Column(String(255), nullable=False)

    # Complaint management
    priority = Column(String(30), default="Medium")
    status = Column(String(30), default="Pending")

    # AI analysis information
    department = Column(String(150), nullable=True)
    classification_confidence = Column(String(30), nullable=True)
    priority_reason = Column(Text, nullable=True)
    recommended_action = Column(Text, nullable=True)

    # Optional image information
    image_filename = Column(String(255), nullable=True)

    # Timestamp
    created_at = Column(DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Complaint {self.complaint_id}: {self.title}>"
