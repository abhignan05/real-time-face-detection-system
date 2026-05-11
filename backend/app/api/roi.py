from fastapi import APIRouter

from app.db.database import SessionLocal
from app.db.models import ROIData

router = APIRouter()


@router.get("/api/roi")
async def get_roi_data():

    db = SessionLocal()

    data = db.query(ROIData).all()

    response = []

    for item in data:

        response.append({
            "id": item.id,
            "top": item.top,
            "right": item.right,
            "bottom": item.bottom,
            "left": item.left,
            "faces_detected": item.faces_detected,
            "created_at": item.created_at
        })

    db.close()

    return response