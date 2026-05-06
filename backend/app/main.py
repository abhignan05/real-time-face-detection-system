from fastapi import FastAPI
from app.api.stream import router as stream_router

app = FastAPI(
    title="Real-Time Face Detection System",
    version="1.0.0"
)

app.include_router(stream_router)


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
