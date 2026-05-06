from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter()


@router.websocket("/ws/video")
async def websocket_video_stream(websocket: WebSocket):

    await websocket.accept()

    try:
        while True:

            data = await websocket.receive_bytes()

            print(f"Received frame size: {len(data)} bytes")

            await websocket.send_text(
                f"Frame received successfully: {len(data)} bytes"
            )

    except WebSocketDisconnect:
        print("Client disconnected")