from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from PIL import Image, ImageDraw

import face_recognition

import io
import base64

from app.db.database import SessionLocal
from app.db.models import ROIData


router = APIRouter()


@router.websocket("/ws/video")
async def websocket_video_stream(websocket: WebSocket):

    await websocket.accept()

    try:

        while True:

            data = await websocket.receive_bytes()

            image = Image.open(io.BytesIO(data))

            rgb_image = image.convert("RGB")

            image_array = face_recognition.load_image_file(
                io.BytesIO(data)
            )

            face_locations = face_recognition.face_locations(
                image_array
            )

            draw = ImageDraw.Draw(rgb_image)

            roi_data = []

            db = SessionLocal()

            for (top, right, bottom, left) in face_locations:

                draw.rectangle(
                    [(left, top), (right, bottom)],
                    outline="red",
                    width=4
                )

                roi_entry = ROIData(
                    top=top,
                    right=right,
                    bottom=bottom,
                    left=left,
                    faces_detected=len(face_locations)
                )

                db.add(roi_entry)

                roi_data.append({
                    "top": top,
                    "right": right,
                    "bottom": bottom,
                    "left": left
                })

            db.commit()

            db.close()

            buffer = io.BytesIO()

            rgb_image.save(buffer, format="JPEG")

            processed_frame = base64.b64encode(
                buffer.getvalue()
            ).decode()

            await websocket.send_json({
                "frame": processed_frame,
                "roi": roi_data
            })

    except WebSocketDisconnect:

        print("Client disconnected")