from fastapi import FastAPI

app = FastAPI(
    title="Real-Time Face Detection System",
    version="1.0.0"
)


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