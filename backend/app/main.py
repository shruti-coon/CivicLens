from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.complaints import router as complaints_router


app = FastAPI(
    title="CivicLens API",
    description="AI-powered Civic Grievance Reporting and Resolution Platform",
    version="1.0.0",
)

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# Register API routes
app.include_router(complaints_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to CivicLens API",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CivicLens",
    }