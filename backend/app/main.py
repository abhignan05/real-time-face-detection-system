from fastapi import FastAPI

from app.api.stream import router as stream_router
from app.api.roi import router as roi_router

from app.db.database import engine
from app.db.models import Base


app = FastAPI(
    title="Real-Time Face Detection System",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)

app.include_router(stream_router)

app.include_router(roi_router)


@app.get("/")
async def root():

    return {
        "message": "Real-Time Face Detection Backend Running"
    }


@app.get("/health")
async def health_check():

    return {
        "status": "healthy"
    }