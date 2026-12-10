from app.db.session import engine, Base

# Import models so SQLAlchemy knows which tables to create
from app.models.complaint import Complaint


def init_db():
    Base.metadata.create_all(bind=engine)
    print("CivicLens database initialized successfully!")


if __name__ == "__main__":
    init_db()